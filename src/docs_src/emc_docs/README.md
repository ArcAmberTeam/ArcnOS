# EMC: machine-control logic and native interfaces

[中文版](README.zh.md)

[Source guide](../README.md) · [Source](../../emc/)

EMC is the historical Enhanced Machine Controller name retained in LinuxCNC source paths. This directory contains both the numerical-control execution core and native user-interface tools.

| Directory | Responsibility | Read next |
| --- | --- | --- |
| [task](../../emc/task/) | Non-real-time command coordination and program execution | [Execution](execution.md) |
| [rs274ngc](../../emc/rs274ngc/) | G/M-code interpretation and canonical actions | [Interpreter](interpreter.md) |
| [tp](../../emc/tp/) | Queued trajectory segments, speed planning, blending | [Motion and planning](motion.md) |
| [motion](../../emc/motion/) | Cyclic motion, jogging, homing, command/status exchange | [Motion and planning](motion.md) |
| [kinematics](../../emc/kinematics/) | Joint-to-axis coordinate transformations | [Kinematics](kinematics.md) |
| [iotask](../../emc/iotask/) | Tool-change and auxiliary-I/O handshakes | [Execution](execution.md) |
| [ini](../../emc/ini/) | Applying machine INI settings to native subsystems | [Configuration and tools](configuration.md) |
| [tooldata](../../emc/tooldata/) | Tool-table storage and database integration | [Configuration and tools](configuration.md) |
| [nml_intf](../../emc/nml_intf/) | LinuxCNC messages, canonical interfaces, shared definitions | [Interfaces](interfaces.md) |
| [pythonplugin](../../emc/pythonplugin/) | Embedded Python support shared by interpreter and Task | [Interpreter](interpreter.md) |
| [canterp](../../emc/canterp/) | Interpreter for printed canonical-command files | [Interpreter](interpreter.md) |
| [sai](../../emc/sai/) | Standalone RS274 interpreter executable | [Interpreter](interpreter.md) |
| [motion-logger](../../emc/motion-logger/) | Diagnostic replacement endpoint that logs motion commands | [Motion and planning](motion.md) |
| [usr_intf](../../emc/usr_intf/) | Python bindings, native UIs, configuration wizards, and tools | [User interfaces](user-interfaces.md) |

The root [linuxcnc.h](../../emc/linuxcnc.h) and [Submakefile](../../emc/Submakefile) provide shared declarations and build integration. C++ mainly owns Task and interpretation; C mainly owns real-time motion and planning. Directory boundaries follow function, so individual modules can contain multiple languages.

For a G-code behavior question, start with `rs274ngc/` and `task/`. For servo-cycle or homing behavior, start with `motion/`. For generated machine configuration, start with the relevant `usr_intf/` wizard. Product Vue/Electron features belong under `app/desktop/`, not these native tools.
