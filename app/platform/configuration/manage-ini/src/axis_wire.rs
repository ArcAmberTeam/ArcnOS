//! Bounded, single-request axis edits. The last line must arrive before a save.
use crate::axis_parameters::{Request, Values};
use serde::Serialize;
use std::io;

#[derive(Debug, PartialEq, Eq, Serialize)]
pub(super) struct Document {
    pub revision: String,
    pub values: Values,
}

fn valid_field(key: &str, value: &str) -> bool {
    !key.is_empty()
        && key.len() <= 64
        && value.len() <= 64
        && key
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || b"._-".contains(&b))
        && value
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || b"._+-".contains(&b))
}

fn invalid() -> io::Error {
    io::Error::other("轴参数请求无效或不完整")
}

pub(super) fn parse(input: &[u8]) -> io::Result<Request> {
    let frame = std::str::from_utf8(input).map_err(io::Error::other)?;
    let body = frame.strip_suffix(".\n").ok_or_else(invalid)?;
    let (header, fields) = body.split_once('\n').ok_or_else(invalid)?;
    let (verb, rest) = header.split_once(' ').ok_or_else(invalid)?;
    let (count, revision) = rest.split_once(' ').unwrap_or((rest, ""));
    if !matches!(count, "3" | "4" | "5") {
        return Err(invalid());
    }
    let count = count.parse().map_err(io::Error::other)?;
    if verb == "read" && rest.len() == 1 && fields.is_empty() {
        return Ok(Request::Read { count });
    }
    if verb != "save"
        || revision.len() != 64
        || !revision
            .bytes()
            .all(|b| b.is_ascii_hexdigit() && !b.is_ascii_uppercase())
        || (!fields.is_empty() && !fields.ends_with('\n'))
    {
        return Err(invalid());
    }
    let mut changes = Values::new();
    for line in fields.split_terminator('\n') {
        let (name, value) = line.split_once('=').ok_or_else(invalid)?;
        if !valid_field(name, value) || changes.insert(name.into(), value.into()).is_some() {
            return Err(invalid());
        }
    }
    Ok(Request::Save {
        count,
        revision: revision.into(),
        changes,
    })
}

fn encode(mut text: String, values: &Values, limit: usize) -> io::Result<String> {
    for (name, value) in values {
        if !valid_field(name, value) {
            return Err(invalid());
        }
        text.push_str(&format!("{name}={value}\n"));
    }
    text.push_str(".\n");
    if text.len() > limit {
        return Err(invalid());
    }
    Ok(text)
}

pub(super) fn save(count: u8, revision: &str, changes: &Values) -> io::Result<String> {
    encode(format!("save {count} {revision}\n"), changes, 16384)
}

pub(super) fn reply(result: io::Result<Document>) -> String {
    result
        .and_then(|doc| encode(format!("ok {}\n", doc.revision), &doc.values, 32768))
        .unwrap_or_else(|error| {
            let message: String = error
                .to_string()
                .chars()
                .filter(|c| !c.is_control())
                .take(2048)
                .collect();
            format!("error {message}\n.\n")
        })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn save_requires_complete_unique_fields_and_retains_clears() {
        let revision = "a".repeat(64);
        let changes = Values::from([
            ("X.maxFeed".into(), "120.5".into()),
            ("C.min".into(), String::new()),
        ]);
        let frame = save(5, &revision, &changes).unwrap();
        let Request::Save {
            count,
            revision: actual,
            changes: parsed,
        } = parse(frame.as_bytes()).unwrap()
        else {
            panic!()
        };
        assert_eq!((count, actual, parsed), (5, revision.clone(), changes));
        for end in 0..frame.len() {
            assert!(parse(&frame.as_bytes()[..end]).is_err());
        }
        for fields in [
            "X.min=1\nX.min=2",
            "X.min=1\r",
            "X.min=2\nloadrt bad",
            "X.min=1=2",
        ] {
            assert!(parse(format!("save 3 {revision}\n{fields}\n.\n").as_bytes()).is_err());
        }
        assert!(parse(b"read 3\n.\n").is_ok());
        assert!(parse(b"read 3\nX.min=1\n.\n").is_err());
        assert!(parse(b"read 6\n.\n").is_err());
    }
}
