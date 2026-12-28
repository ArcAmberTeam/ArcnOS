# Native user interfaces and configuration tools

[中文版](user-interfaces.zh.md)

[EMC overview](README.md) · [Source](../../emc/usr_intf/)

`usr_intf/` contains multiple native front ends and support tools. These are separate from the product Vue/Electron desktop.

## Interface directories

| Directory | Content and entry points |
| --- | --- |
| [gmoccapy](../../emc/usr_intf/gmoccapy/) | GTK machine UI; `gmoccapy.py`, Glade layout, dialogs, preferences, notifications |
| [gscreen](../../emc/usr_intf/gscreen/) | GTK screen framework; `gscreen.py`, layouts, MDI and machine-interface adapters |
| [touchy](../../emc/usr_intf/touchy/) | Touch-oriented GTK UI; `touchy.py`, `emc_interface.py`, `hal_interface.py` |
| [gremlin](../../emc/usr_intf/gremlin/) | GTK toolpath-preview widget and runner, `gremlin.py` and `gremlin-run` |
| [mdro](../../emc/usr_intf/mdro/) | Manual digital readout; `mdro.py` reads HAL position pins and native status |
| [pyui](../../emc/usr_intf/pyui/) | Panel UI support, commands, widgets, configuration specifications and validation |
| [python-interface](../../emc/usr_intf/python-interface/) | Compiled `linuxcnc` extension; see [native interfaces](interfaces.md) |
| [python-tools](../../emc/usr_intf/python-tools/) | Standalone utilities including MDI, INI checking, teach-in, manual tool-change dialog, and image-to-G-code conversion |
| [tk-support](../../emc/usr_intf/tk-support/) | Togl/Tk OpenGL support in `togl.c` and `_toglmodule.c` |

## Configuration wizards

[pncconf](../../emc/usr_intf/pncconf/) owns a graphical machine-configuration workflow. `pncconf.py` is the main program, `pages.py` handles pages, `data.py` holds configuration data, and `private_data.py` provides internal definitions.

[build_HAL.py](../../emc/usr_intf/pncconf/build_HAL.py) writes HAL configuration from collected data; [build_INI.py](../../emc/usr_intf/pncconf/build_INI.py) writes INI configuration. Neither file is the HAL core library or the real-time motion controller. [pncconf-help](../../emc/usr_intf/pncconf/pncconf-help/) contains help text and illustrations.

[stepconf](../../emc/usr_intf/stepconf/) is a stepper-oriented configuration wizard. `stepconf.py`, `pages.py`, Glade pages, `build_HAL.py`, and `build_INI.py` form its UI and generation path; `import_mach.py` handles import support. Generated configurations require machine-specific review.

## Files at usr_intf root

[halui.cc](../../emc/usr_intf/halui.cc) maps HAL-oriented controls to LinuxCNC commands. [emcsh.cc](../../emc/usr_intf/emcsh.cc) and [shcom.cc](../../emc/usr_intf/shcom.cc) support native shell/Tcl access. [emcrsh.cc](../../emc/usr_intf/emcrsh.cc), [emclcd.cc](../../emc/usr_intf/emclcd.cc), [emcsched.cc](../../emc/usr_intf/emcsched.cc), and [schedrmt.cc](../../emc/usr_intf/schedrmt.cc) implement retained remote-shell, LCD, and scheduling tools.

Their existence is not permission for the product UI to bypass the Controller. Build availability is defined by [Submakefile](../../emc/usr_intf/Submakefile) and child fragments.
