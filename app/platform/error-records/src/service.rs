use crate::{
    categories, database, event::Event, export, provision, Result, EXPORT, RUNTIME, STATE,
};
use serde_json::json;
use std::{
    fs,
    io::{Read, Write},
    os::{
        fd::AsRawFd,
        unix::{
            fs::PermissionsExt,
            net::{UnixDatagram, UnixListener, UnixStream},
        },
    },
    path::{Path, PathBuf},
    sync::{
        atomic::{AtomicU64, Ordering},
        mpsc::{self, Receiver, SyncSender},
        Arc, Mutex,
    },
    time::{Duration, Instant},
};

#[derive(Default)]
struct Health {
    accepted: AtomicU64,
    rejected: AtomicU64,
    dropped: AtomicU64,
    database: Mutex<String>,
}

fn allowed(uid: u32) -> bool {
    uid == 0
        || ["linuxcnc", "cnc-maint", "cnc-errors"]
            .iter()
            .any(|name| provision::uid(name).ok() == Some(uid))
}

#[cfg(target_os = "linux")]
fn receive(socket: &UnixDatagram) -> Result<(Vec<u8>, u32, i32)> {
    let mut data = vec![0u8; 16384];
    let mut control = [0usize; 16];
    let mut iov = libc::iovec {
        iov_base: data.as_mut_ptr().cast(),
        iov_len: data.len(),
    };
    let mut message: libc::msghdr = unsafe { std::mem::zeroed() };
    message.msg_iov = &mut iov;
    message.msg_iovlen = 1;
    message.msg_control = control.as_mut_ptr().cast();
    message.msg_controllen = std::mem::size_of_val(&control);
    let size = unsafe { libc::recvmsg(socket.as_raw_fd(), &mut message, 0) };
    if size < 0 {
        return Err(std::io::Error::last_os_error().into());
    }
    if message.msg_flags & (libc::MSG_TRUNC | libc::MSG_CTRUNC) != 0 {
        return Err("Truncated event".into());
    }
    let header = unsafe { libc::CMSG_FIRSTHDR(&message) };
    if header.is_null()
        || unsafe {
            (*header).cmsg_type != libc::SCM_CREDENTIALS || (*header).cmsg_level != libc::SOL_SOCKET
        }
    {
        return Err("Missing sender credentials".into());
    }
    let peer = unsafe { std::ptr::read_unaligned(libc::CMSG_DATA(header).cast::<libc::ucred>()) };
    if !allowed(peer.uid) {
        return Err("Unauthorized event sender".into());
    }
    data.truncate(size as usize);
    Ok((data, peer.uid, peer.pid))
}
#[cfg(not(target_os = "linux"))]
fn receive(_: &UnixDatagram) -> Result<(Vec<u8>, u32, i32)> {
    Err("Linux credentials required".into())
}

fn export_pending(cursor: &mut String, batch: &mut Vec<(PathBuf, Event)>) -> Result<()> {
    let pending = Path::new(STATE).join("pending");
    let mut entries = fs::read_dir(pending)?.collect::<std::io::Result<Vec<_>>>()?;
    entries.sort_by_key(|entry| entry.file_name());
    let split = entries
        .partition_point(|entry| entry.file_name().to_string_lossy().as_ref() <= cursor.as_str());
    let entries = entries[split..].iter().chain(entries[..split].iter());
    for entry in entries.take(256) {
        *cursor = entry.file_name().to_string_lossy().into_owned();
        if !entry.file_type()?.is_file()
            || entry.path().extension().and_then(|x| x.to_str()) != Some("json")
        {
            continue;
        }
        let event: Event = serde_json::from_slice(&fs::read(entry.path())?)?;
        export::write(Path::new(EXPORT), &event)?;
        batch.push((entry.path(), event));
    }
    Ok(())
}

fn validate_filter(filter: &str) -> Result<()> {
    if !filter.is_empty()
        && filter != "status"
        && !categories::ALL.contains(&filter)
        && uuid::Uuid::parse_str(filter).is_err()
    {
        return Err("Unknown error category or event ID".into());
    }
    Ok(())
}

//--------//
// BEGIN: HistoryWorker
struct HistoryRequest {
    filter: String,
    reply: SyncSender<serde_json::Value>,
}

fn history_worker(requests: Receiver<HistoryRequest>, health: Arc<Health>) {
    let mut server = database::HistoryServer::new();
    let mut cursor = String::new();
    let mut last_error = String::new();
    let mut last_cleanup = Instant::now();
    let mut next_scan = Instant::now();
    loop {
        let wait = next_scan.saturating_duration_since(Instant::now());
        let request = match requests.recv_timeout(wait) {
            Ok(request) => Some(request),
            Err(mpsc::RecvTimeoutError::Timeout) => None,
            Err(mpsc::RecvTimeoutError::Disconnected) => return,
        };
        let result = (|| -> Result<()> {
            // Export first, even during cold startup or a database outage.
            // A damaged entry must not discard the valid prefix of a batch.
            let mut batch = Vec::new();
            let exported = if Instant::now() >= next_scan {
                next_scan = Instant::now() + Duration::from_secs(1);
                export_pending(&mut cursor, &mut batch)
            } else {
                Ok(())
            };
            let demand = !batch.is_empty() || request.is_some();
            server.poll(demand)?;
            if !demand || server.stopping() {
                return exported;
            }
            let starting = server.idle();
            if starting {
                health.set_database("starting");
            }
            server.with_connection(|connection| {
                let writing = !batch.is_empty();
                for (path, event) in batch {
                    database::insert(connection, &event)?;
                    fs::remove_file(path)?;
                }
                if starting || writing || last_cleanup.elapsed() >= Duration::from_secs(60) {
                    database::retain(connection)?;
                }
                if let Some(request) = request {
                    let rows = database::query(connection, &request.filter)?;
                    let _ = request.reply.send(rows);
                }
                exported
            })
        })();
        match result {
            Ok(()) => {
                last_error.clear();
                health.set_database(server.state());
            }
            Err(error) => {
                let message = crate::event::redact(&error.to_string());
                if message != last_error {
                    eprintln!("Error storage: {message}");
                    betterlinuxcnc_error_client::report("error-records", "storage_error", &message);
                }
                health.set_database(&message);
                last_error = message;
            }
        }
        if last_cleanup.elapsed() >= Duration::from_secs(60) {
            let _ = export::retain(Path::new(EXPORT));
            last_cleanup = Instant::now();
        }
    }
}
// END: HistoryWorker
//--------//

impl Health {
    fn set_database(&self, message: &str) {
        if let Ok(mut status) = self.database.lock() {
            if *status != message {
                status.clear();
                status.push_str(message);
            }
        }
    }
}

fn query_server(listener: UnixListener, health: Arc<Health>, requests: SyncSender<HistoryRequest>) {
    for stream in listener.incoming() {
        let Ok(mut stream) = stream else {
            continue;
        };
        let reply = (|| -> Result<serde_json::Value> {
            stream.set_read_timeout(Some(Duration::from_secs(2)))?;
            stream.set_write_timeout(Some(Duration::from_secs(2)))?;
            #[cfg(target_os = "linux")]
            {
                let mut peer: libc::ucred = unsafe { std::mem::zeroed() };
                let mut length = std::mem::size_of_val(&peer) as libc::socklen_t;
                if unsafe {
                    libc::getsockopt(
                        stream.as_raw_fd(),
                        libc::SOL_SOCKET,
                        libc::SO_PEERCRED,
                        (&mut peer as *mut libc::ucred).cast(),
                        &mut length,
                    )
                } != 0
                    || !allowed(peer.uid)
                {
                    return Err("Unauthorized diagnostic reader".into());
                }
            }
            let mut buffer = Vec::new();
            (&mut stream).take(129).read_to_end(&mut buffer)?;
            if buffer.len() > 128 {
                return Err("Query too long".into());
            }
            let filter = std::str::from_utf8(&buffer)?.trim();
            if filter == "status" {
                return Ok(
                    json!({"categories":categories::ALL,"database":*health.database.lock().map_err(|_| "Health unavailable")?,
                    "accepted":health.accepted.load(Ordering::Relaxed),"rejected":health.rejected.load(Ordering::Relaxed),
                    "dropped":health.dropped.load(Ordering::Relaxed),"pending":fs::read_dir(Path::new(STATE).join("pending"))?.count(),
                    "exports":EXPORT}),
                );
            }
            validate_filter(filter)?;
            let (reply, result) = mpsc::sync_channel(1);
            if requests
                .try_send(HistoryRequest {
                    filter: filter.into(),
                    reply,
                })
                .is_ok()
            {
                if let Ok(rows) = result.recv_timeout(Duration::from_secs(7)) {
                    return Ok(rows);
                }
            }
            export::query(Path::new(EXPORT), filter)
        })();
        let reply = match reply {
            Ok(value) => value,
            Err(error) => json!({"error":crate::event::redact(&error.to_string())}),
        };
        if let Ok(bytes) = serde_json::to_vec(&reply) {
            let _ = stream.write_all(&bytes);
        }
    }
}

pub(crate) fn query(args: &[String]) -> Result<()> {
    if args.len() > 1 {
        return Err("Use errors [category|event-id|status]".into());
    }
    let filter = args.first().map(String::as_str).unwrap_or("");
    validate_filter(filter)?;
    let mut socket = UnixStream::connect(format!("{RUNTIME}/query.sock"))?;
    #[cfg(target_os = "linux")]
    {
        let mut peer: libc::ucred = unsafe { std::mem::zeroed() };
        let mut length = std::mem::size_of_val(&peer) as libc::socklen_t;
        if unsafe {
            libc::getsockopt(
                socket.as_raw_fd(),
                libc::SOL_SOCKET,
                libc::SO_PEERCRED,
                (&mut peer as *mut libc::ucred).cast(),
                &mut length,
            )
        } != 0
            || peer.uid != provision::uid("cnc-errors")?
        {
            return Err("Untrusted error-query service".into());
        }
    }
    socket.set_read_timeout(Some(Duration::from_secs(10)))?;
    socket.set_write_timeout(Some(Duration::from_secs(2)))?;
    socket.write_all(filter.as_bytes())?;
    socket.shutdown(std::net::Shutdown::Write)?;
    let mut bytes = Vec::new();
    socket.take(2 * 1024 * 1024).read_to_end(&mut bytes)?;
    let result: serde_json::Value = serde_json::from_slice(&bytes)?;
    println!("{}", serde_json::to_string_pretty(&result)?);
    if result.get("error").is_some() {
        return Err("Diagnostic query failed".into());
    }
    Ok(())
}

pub(crate) fn run() -> Result<()> {
    if unsafe { libc::geteuid() } != provision::uid("cnc-errors")? {
        return Err("Dedicated error account required".into());
    }
    crate::config::load()?;
    let health = Arc::new(Health::default());
    std::thread::spawn(crate::native_logs::run);
    for name in ["events.sock", "query.sock"] {
        let path = Path::new(RUNTIME).join(name);
        if path.exists() {
            fs::remove_file(path)?;
        }
    }
    let socket = UnixDatagram::bind(betterlinuxcnc_error_client::SOCKET)?;
    #[cfg(target_os = "linux")]
    {
        let enabled: libc::c_int = 1;
        if unsafe {
            libc::setsockopt(
                socket.as_raw_fd(),
                libc::SOL_SOCKET,
                libc::SO_PASSCRED,
                (&enabled as *const libc::c_int).cast(),
                std::mem::size_of_val(&enabled) as libc::socklen_t,
            )
        } != 0
        {
            return Err(std::io::Error::last_os_error().into());
        }
    }
    fs::set_permissions(
        betterlinuxcnc_error_client::SOCKET,
        fs::Permissions::from_mode(0o660),
    )?;
    let listener = UnixListener::bind(format!("{RUNTIME}/query.sock"))?;
    fs::set_permissions(
        format!("{RUNTIME}/query.sock"),
        fs::Permissions::from_mode(0o660),
    )?;
    health.set_database("idle");
    let (requests, receiver) = mpsc::sync_channel(1);
    let query_health = Arc::clone(&health);
    std::thread::spawn(move || query_server(listener, query_health, requests));
    let database_health = Arc::clone(&health);
    std::thread::spawn(move || history_worker(receiver, database_health));
    loop {
        match receive(&socket).and_then(|(bytes, uid, pid)| Event::receive(&bytes, uid, pid)) {
            Ok(event) => match export::spool(&Path::new(STATE).join("pending"), &event) {
                Ok(()) => {
                    health.accepted.fetch_add(1, Ordering::Relaxed);
                }
                Err(_) => {
                    health.dropped.fetch_add(1, Ordering::Relaxed);
                }
            },
            Err(_) => {
                health.rejected.fetch_add(1, Ordering::Relaxed);
            }
        }
    }
}
