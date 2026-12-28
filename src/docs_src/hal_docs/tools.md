# HAL command, inspection, and generation tools

[中文版](tools.zh.md)

[HAL overview](README.md) · [Source](../../hal/utils/)

| Tool or group | Source entry | Responsibility |
| --- | --- | --- |
| `halcmd` | `halcmd_main.c`, `halcmd.c`, `halcmd_commands.cc` | Parse/execute HAL configuration and inspection commands |
| Completion | `halcmd_completion.c` | Command-line completion |
| Tcl binding | `halsh.c` | Reuse HAL command support from Tcl |
| `halrmt` | `halrmt.c` | Retained remote HAL command interface |
| `halmeter` | `meter.c` | Display selected HAL values |
| `halscope` | `scope.c`, `scope_disp.c`, `scope_horiz.c`, `scope_vert.c`, `scope_trig.c`, `scope_files.c` | Acquisition display, axes, triggering, and capture files |
| Scope sampling | `scope_rt.c` | Real-time sample collection supporting the user-space scope |
| `halcompile` | [halcompile.g](../../hal/utils/halcompile.g) | Parse component declarations and generate component code/documentation |
| Device-access helpers | `pci_read.c`, `pci_write.c`, `upci.c`, `elbpcom.py`, `bitfile.c` | Specific low-level device/bitfile utilities |

[Submakefile](../../hal/utils/Submakefile) records executable targets, optional GUI dependencies, and generated tool installation. It also installs HostMot2-related generator resources whose source belongs to [mesa-hostmot2](hostmot2.md).

Inspection tools and configuration tools have different effects: reading a signal is not the same operation as loading a component, changing a parameter, or linking pins. `halcmd` can perform both kinds of operation. This guide describes source ownership and does not authorize live configuration changes.

A component `.comp` file is processed into generated source by `halcompile`; its declared pins/parameters and function body are the durable source. Source generation and compilation remain subject to the repository's CI-only build rules.
