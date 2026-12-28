//! Read the native machine files back into the validated commissioning model.
use super::{
    axis_parameters, estop, homing, motor_field, require, runtime, JogSpeed, Launcher, Mesa,
    Profile, Settings, Values, LAYOUTS,
};
use crate::ini;
use std::{collections::BTreeMap, io, str::FromStr};

pub(super) const ENTRY: &str = "launcher.ini";
const SETUP: &str = "BETTERCNC_SETUP";

pub(super) fn optional<T: FromStr>(text: &str, section: &str, key: &str) -> io::Result<Option<T>> {
    ini::get(text, section, key)
        .map(|s| {
            s.parse()
                .map_err(|_| io::Error::other(format!("{section}.{key} 无效")))
        })
        .transpose()
}

pub(super) fn required<T: FromStr>(text: &str, section: &str, key: &str) -> io::Result<T> {
    optional(text, section, key)?.ok_or_else(|| io::Error::other(format!("缺少 {section}.{key}")))
}

fn inputs(text: &str, count: u8) -> io::Result<Values> {
    let mut values = axis_parameters::values(text, count)?;
    // AUTO homing fields and an implicit positive direction are derived, not user overrides.
    let manual = ini::get(text, "BETTERCNC_HOMING", "MANUAL_HOMING").unwrap_or("");
    let planned = ini::get(text, "BETTERCNC_HOMING", "PROFILE").is_some();
    values.retain(|key, value| {
        let Some((axis, field)) = key.split_once('.') else {
            return false;
        };
        if matches!(field, "homeSequence" | "homeOffset") && (planned || manual.contains(axis)) {
            return false;
        }
        axis_parameters::FIELDS.contains(&field) && !(field == "direction" && value == "positive")
    });
    if homing::wrapped_c(text, 'C') {
        values.insert("C.wrappedRotary".into(), "1".into());
    }
    Ok(values)
}

//--------//
// BEGIN: NativeProfile
impl Settings {
    // Keep only settings that cannot be recovered verbatim from the native fields.
    // In particular, a capped jogging speed must not replace the configured feed.
    pub(super) fn complete_ini(&self, count: u8, text: &mut String) -> io::Result<()> {
        let native = inputs(text, count)?;
        let profile = &self.launcher.profiles[&count];
        let mut extras = Values::new();
        for axis in profile.axes.chars().map(|a| a.to_string()) {
            for (field, value) in self.axes[&axis][&count]
                .iter()
                .chain(&self.motors[&count][&axis])
            {
                let key = format!("{axis}.{field}");
                if native.get(&key) != Some(value) {
                    extras.insert(key, value.clone());
                }
            }
        }
        if let Some(jog) = &profile.jog_mm_s {
            require(jog.xy.is_finite() && jog.z.is_finite(), "点动速度无效")?;
            if ini::get(text, "BETTERCNC_JOG", "XY_MM_S").is_none() {
                extras.insert("XY_MM_S".into(), jog.xy.to_string());
                extras.insert("Z_MM_S".into(), jog.z.to_string());
            }
        }
        if !extras.is_empty() {
            text.push_str(&format!("\n[{SETUP}]\n"));
            for (key, value) in extras {
                text.push_str(&format!("{key} = {value}\n"));
            }
        }
        ini::validate(text)
    }

    pub(super) fn launcher_ini(&self, fingerprint: &str) -> String {
        let v = &self.launcher.verification;
        let mut text = format!(
            "[STARTUP]\nVERSION = 2\nMODE = {}\nSELECTED_AXIS_COUNT = {}\nPROFILE_SHA256 = {fingerprint}\n\n\
             [VERIFICATION]\nSAFETY_CHAIN = {}\nSWITCH_INPUTS = {}\nDRIVE_WIRING_AND_SCALE = {}\n\
             MOTOR_MAPPING = {}\nMOTOR_DIRECTIONS = {}\nHOMING_SPEEDS = {}\n\n[MESA]\n",
            self.launcher.mode, self.launcher.selected_axis_count, v.safety_chain, v.switch_inputs,
            v.drive_wiring_and_scale, v.motor_mapping, v.motor_directions, v.homing_speeds
        );
        if let Some(model) = &self.mesa.model {
            text.push_str(&format!("MODEL = {model}\n"));
        }
        if let Some(address) = self.mesa.address {
            text.push_str(&format!("ADDRESS = {address}\n"));
        }
        if let Some(count) = self.mesa.stepgens {
            text.push_str(&format!("STEPGENS = {count}\n"));
        }
        self.mesa.limit_inputs.write_ini(&mut text);
        self.estop.write_ini(&mut text);
        text
    }

    pub(super) fn from_ini(
        boot: &str,
        mut load: impl FnMut(&str) -> io::Result<String>,
    ) -> io::Result<Self> {
        ini::validate(boot)?;
        require(
            ini::get(boot, "STARTUP", "VERSION") == Some("2"),
            "启动配置版本无效",
        )?;
        let verified = |key| required(boot, "VERIFICATION", key);
        let verification = runtime::Verification {
            safety_chain: verified("SAFETY_CHAIN")?,
            switch_inputs: verified("SWITCH_INPUTS")?,
            drive_wiring_and_scale: verified("DRIVE_WIRING_AND_SCALE")?,
            motor_mapping: verified("MOTOR_MAPPING")?,
            motor_directions: verified("MOTOR_DIRECTIONS")?,
            homing_speeds: verified("HOMING_SPEEDS")?,
        };
        let mut axes: BTreeMap<String, BTreeMap<u8, Values>> = BTreeMap::new();
        let mut motors = BTreeMap::new();
        let mut profiles = BTreeMap::new();
        for (count, layout) in LAYOUTS {
            let path = format!("generated/axis-{count}.ini");
            let text = load(&path)?;
            ini::validate(&text)?;
            let native = inputs(&text, count)?;
            let mut drives = BTreeMap::new();
            for axis in layout.chars().map(|a| a.to_string()) {
                let mut fields = Values::new();
                let mut motor = Values::new();
                for &field in axis_parameters::FIELDS
                    .iter()
                    .chain(["drive", "wrappedRotary"].iter())
                {
                    let key = format!("{axis}.{field}");
                    if let Some(value) = ini::get(&text, SETUP, &key)
                        .or_else(|| native.get(&key).map(String::as_str))
                    {
                        let target = if motor_field(field) {
                            &mut motor
                        } else {
                            &mut fields
                        };
                        target.insert(field.into(), value.to_owned());
                    }
                }
                axes.entry(axis.clone()).or_default().insert(count, fields);
                drives.insert(axis, motor);
            }
            motors.insert(count, drives);
            let jog = |key| -> io::Result<Option<f64>> {
                Ok(optional(&text, "BETTERCNC_JOG", key)?.or(optional(&text, SETUP, key)?))
            };
            let jog_mm_s = match (jog("XY_MM_S")?, jog("Z_MM_S")?) {
                (Some(xy), Some(z)) => Some(JogSpeed { xy, z }),
                (None, None) => None,
                _ => return Err(io::Error::other("点动参数不完整")),
            };
            profiles.insert(
                count,
                Profile {
                    axes: layout.into(),
                    ini: path,
                    hal: format!("generated/axis-{count}.hal"),
                    manual_homing: ini::get(&text, "BETTERCNC_HOMING", "MANUAL_HOMING")
                        .unwrap_or("")
                        .chars()
                        .collect(),
                    zhulong_z_first: homing::ZFirst::from_ini(&text)?,
                    jog_mm_s,
                },
            );
        }
        let launcher = Launcher {
            schema_version: 1,
            mode: required(boot, "STARTUP", "MODE")?,
            selected_axis_count: required(boot, "STARTUP", "SELECTED_AXIS_COUNT")?,
            verification,
            profiles,
            // These are the PA editor's public document names, never paths for native storage.
            axis_files: axes
                .keys()
                .map(|key| (key.clone(), format!("axes/{key}.json")))
                .collect(),
            motors: "motors.json".into(),
            mesa: "mesa.json".into(),
            estop: estop::FILE.into(),
        };
        let settings = Self {
            launcher,
            axes,
            motors,
            mesa: Mesa {
                model: optional(boot, "MESA", "MODEL")?,
                address: optional(boot, "MESA", "ADDRESS")?,
                stepgens: optional(boot, "MESA", "STEPGENS")?,
                limit_inputs: homing::LimitInputs::from_ini(boot)?,
            },
            estop: estop::EStop::from_ini(boot)?,
        };
        settings.validate_layout()?;
        Ok(settings)
    }
}
// END: NativeProfile
//--------//
