//! Publish one validated generation of native INI and HAL files at a time.
use super::{machine_present, native, require, runtime, Launcher, Settings, LAYOUTS};
use crate::configuration;
use serde::de::DeserializeOwned;
use sha2::{Digest, Sha256};
use std::{
    collections::{BTreeMap, BTreeSet},
    fs,
    io::{self, Write},
    os::unix::fs::PermissionsExt,
    path::Path,
};

pub(super) type Files = BTreeMap<String, String>;

pub(super) struct Snapshot {
    pub settings: Settings,
    pub revision: String,
    pub original: Files,
}

pub(super) fn digest(files: &Files) -> String {
    let mut hash = Sha256::new();
    for (name, contents) in files {
        hash.update(name.as_bytes());
        hash.update([0]);
        hash.update(contents.as_bytes());
        hash.update([0]);
    }
    format!("{:x}", hash.finalize())
}

fn read(root: &Path, name: &str) -> io::Result<String> {
    Ok(configuration::load(&root.join(name))?.content)
}

//--------//
// BEGIN: LegacyImport
fn legacy<T: DeserializeOwned>(root: &Path, name: &str, original: &mut Files) -> io::Result<T> {
    // Compare the precise bytes we parsed against the source after backup.
    let text = read(root, name)?;
    let document = serde_json::from_str(&text)?;
    original.insert(name.into(), text);
    Ok(document)
}

fn import(root: &Path, defaults: &Path) -> io::Result<(Settings, Files)> {
    let mut original = Files::new();
    let mut entry: serde_json::Value = legacy(root, "launcher.json", &mut original)?;
    let missing_policy = entry.get("estop").is_none();
    if missing_policy {
        require(
            entry.is_object()
                && fs::symlink_metadata(root.join(super::estop::FILE))
                    .is_err_and(|e| e.kind() == io::ErrorKind::NotFound),
            "急停配置引用缺失，请检查原配置",
        )?;
        entry["estop"] = super::estop::FILE.into();
    }
    let launcher: Launcher = serde_json::from_value(entry)?;
    launcher.validate()?;
    let mut axes = BTreeMap::new();
    for (axis, name) in &launcher.axis_files {
        axes.insert(axis.clone(), legacy(root, name, &mut original)?);
    }
    let settings = Settings {
        axes,
        motors: legacy(root, &launcher.motors, &mut original)?,
        mesa: legacy(root, &launcher.mesa, &mut original)?,
        estop: if missing_policy {
            super::estop::EStop::from_ini(&read(defaults, native::ENTRY)?)?
        } else {
            legacy(root, &launcher.estop, &mut original)?
        },
        launcher,
    };
    settings.validate_layout()?;
    // Never activate edited or unreviewed wiring during an upgrade.
    for (&count, profile) in &settings.launcher.profiles {
        let expected = settings.render(count)?;
        for (name, text) in [(&profile.ini, expected.ini), (&profile.hal, expected.hal)] {
            let old = read(root, name)?;
            require(old == text, "原有 INI 或 HAL 与配置不一致，已取消迁移")?;
            original.insert(name.clone(), old);
        }
    }
    if settings.launcher.mode != "setup" {
        let name = "generated/runtime.json";
        let old = read(root, name)?;
        require(
            !missing_policy
                && serde_json::from_str::<serde_json::Value>(&old)?
                    == serde_json::json!({"ini":"axis-5.ini"}),
            "旧运行入口无效",
        )?;
        original.insert(name.into(), old);
    }
    check_tree(root, &original)?;
    Ok((settings, original))
}

pub(super) fn initialize(root: &Path, defaults: &Path) -> io::Result<()> {
    match fs::symlink_metadata(root) {
        Ok(_) => {
            configuration::trusted(root)?;
            if root.join(native::ENTRY).try_exists()? {
                return Settings::load(root).map(|_| ());
            }
            configuration::stopped()?;
            let (settings, original) = import(root, defaults)?;
            configuration::backup_stopped()?;
            publish(root, &settings.files()?, Some(&original))
        }
        Err(e) if e.kind() == io::ErrorKind::NotFound => {
            configuration::trusted(
                root.parent()
                    .ok_or_else(|| io::Error::other("Missing setup parent"))?,
            )?;
            let settings =
                Settings::from_ini(&read(defaults, native::ENTRY)?, |name| read(defaults, name))?;
            require(settings.launcher.mode == "setup", "初始配置必须为离线模式")?;
            publish(root, &settings.files()?, None)
        }
        Err(e) => Err(e),
    }
}
// END: LegacyImport
//--------//

//--------//
// BEGIN: ConfigurationTransaction
impl Settings {
    pub(super) fn load(root: &Path) -> io::Result<Self> {
        Ok(Self::snapshot(root, false)?.settings)
    }

    pub(super) fn snapshot(root: &Path, allow_revocation: bool) -> io::Result<Snapshot> {
        let boot = read(root, native::ENTRY)?;
        let settings = Self::from_ini(&boot, |name| read(root, name))?;
        let mut files = settings.files()?;
        check_tree(root, &files)?;
        let revision = digest(&files);
        // A damaged HAL must block startup, but the operator must still be able
        // to revoke a previous commissioning decision and return to setup.
        for (name, expected) in &mut files {
            let current = read(root, name)?;
            if allow_revocation && settings.launcher.mode != "setup" && name.ends_with(".hal") {
                *expected = current;
            } else {
                require(current == *expected, "启动 INI 或 HAL 已改变，请检查配置")?;
            }
        }
        Ok(Snapshot {
            settings,
            revision,
            original: files,
        })
    }

    pub(super) fn validate_layout(&self) -> io::Result<()> {
        self.launcher.validate()?;
        require(
            self.axes.len() == 5 && self.motors.len() == 3,
            "配置文件不完整",
        )?;
        for axis in ["X", "Y", "Z", "B", "C"] {
            let profiles = self
                .axes
                .get(axis)
                .ok_or_else(|| io::Error::other("缺少轴文件"))?;
            let expected = LAYOUTS
                .iter()
                .filter(|(_, layout)| layout.contains(axis))
                .map(|(n, _)| *n);
            require(profiles.keys().copied().eq(expected), "轴和方案不匹配")?;
        }
        for (count, layout) in LAYOUTS {
            let motors = self
                .motors
                .get(&count)
                .ok_or_else(|| io::Error::other("缺少电机配置"))?;
            require(
                motors.len() == layout.len()
                    && layout.chars().all(|c| motors.contains_key(&c.to_string())),
                "电机和轴不匹配",
            )?;
        }
        Ok(())
    }

    pub(super) fn files(&self) -> io::Result<Files> {
        self.validate_layout()?;
        let mut files = Files::new();
        for (&count, profile) in &self.launcher.profiles {
            let mut output = self.render(count)?;
            self.complete_ini(count, &mut output.ini)?;
            files.insert(profile.ini.clone(), output.ini);
            files.insert(profile.hal.clone(), output.hal);
        }
        if self.launcher.mode != "setup" {
            files.insert(runtime::ENTRY.into(), runtime::ACTIVATED.into());
        }
        files.insert(native::ENTRY.into(), self.launcher_ini(&digest(&files)));
        Ok(files)
    }
}
// END: ConfigurationTransaction
//--------//

fn verify_files(root: &Path, files: &Files) -> io::Result<()> {
    check_tree(root, files)?;
    for (name, text) in files {
        require(read(root, name)? == *text, "INI 或 HAL 与已验收配置不一致")?;
    }
    Ok(())
}

pub(super) fn publish(root: &Path, files: &Files, original: Option<&Files>) -> io::Result<()> {
    // A save must be lossless even with unassigned drives and capped jog speeds.
    let decoded = Settings::from_ini(&files[native::ENTRY], |name| Ok(files[name].clone()))?;
    require(decoded.files()? == *files, "轴配置无法无损回读，未写入")?;
    let parent = root
        .parent()
        .ok_or_else(|| io::Error::other("Missing setup parent"))?;
    let stage = tempfile::Builder::new()
        .prefix(".startup-")
        .tempdir_in(parent)?;
    let dir = stage.path();
    fs::create_dir(dir.join("generated"))?;
    for (path, text) in files {
        let mut file = fs::File::create_new(dir.join(path))?;
        file.write_all(text.as_bytes())?;
        file.set_permissions(fs::Permissions::from_mode(0o644))?;
        file.sync_all()?;
    }
    for sub in ["generated", ""] {
        let folder = fs::File::open(dir.join(sub))?;
        folder.set_permissions(fs::Permissions::from_mode(0o755))?;
        folder.sync_all()?;
    }
    verify_files(dir, files)?;
    if let Some(previous) = original {
        verify_files(root, previous)?;
        configuration::stopped()?;
    }
    require(!machine_present()?, "机床配置已改变，未写入")?;
    publish_directory(dir, root, original.is_some())?;
    fs::File::open(parent)?.sync_all()
}

fn check_tree(root: &Path, files: &BTreeMap<String, String>) -> io::Result<()> {
    let mut expected: BTreeSet<_> = files.keys().map(|name| root.join(name)).collect();
    let mut folders = vec!["", "generated"];
    if files.contains_key("launcher.json") {
        folders.push("axes");
    }
    for sub in &folders[1..] {
        expected.insert(root.join(sub));
    }
    for sub in folders {
        let dir = root.join(sub);
        configuration::trusted(&dir)?;
        for entry in fs::read_dir(&dir)? {
            let entry = entry?;
            let path = entry.path();
            let kind = entry.file_type()?;
            require(
                expected.remove(&path) && (kind.is_file() || (kind.is_dir() && sub.is_empty())),
                "启动配置目录包含未管理文件，已保留原配置",
            )?;
            if kind.is_file() {
                configuration::trusted(&path)?;
            }
        }
    }
    require(expected.is_empty(), "启动配置不完整，请先检查原配置")
}

#[cfg(target_os = "linux")]
fn publish_directory(stage: &Path, target: &Path, replace: bool) -> io::Result<()> {
    let src = std::ffi::CString::new(stage.as_os_str().as_encoded_bytes())?;
    let dst = std::ffi::CString::new(target.as_os_str().as_encoded_bytes())?;
    let flags = if replace {
        libc::RENAME_EXCHANGE
    } else {
        libc::RENAME_NOREPLACE
    };
    // SAFETY: both paths are fixed descendants of one root-owned parent. They
    // remain allocated through the syscall. The old tree moves to TempDir.
    if unsafe {
        libc::renameat2(
            libc::AT_FDCWD,
            src.as_ptr(),
            libc::AT_FDCWD,
            dst.as_ptr(),
            flags,
        )
    } != 0
    {
        return Err(io::Error::last_os_error());
    }
    Ok(())
}

#[cfg(not(target_os = "linux"))]
fn publish_directory(_: &Path, _: &Path, _: bool) -> io::Result<()> {
    Err(io::Error::other("Startup configuration requires Linux"))
}
