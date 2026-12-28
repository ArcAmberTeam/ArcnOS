# Task execution and auxiliary I/O

[中文版](execution.zh.md)

[EMC overview](README.md)

## Task

[task](../../emc/task/) coordinates native command execution in non-real-time user space. It receives commands, maintains execution modes, invokes interpretation, and waits for the relevant motion or I/O conditions before progressing.

| Source | Role |
| --- | --- |
| [emctaskmain.cc](../../emc/task/emctaskmain.cc) | Main coordination loop, command handling, interpreter/execution sequencing |
| [emctask.cc](../../emc/task/emctask.cc) | Task-level implementation support |
| [emccanon.cc](../../emc/task/emccanon.cc) | Converts interpreter canonical calls into execution actions |
| [taskintf.cc](../../emc/task/taskintf.cc) | Native interfaces to motion and I/O |
| [emcsvr.cc](../../emc/task/emcsvr.cc) | NML server entry |
| [taskclass.hh](../../emc/task/taskclass.hh), [taskmodule.cc](../../emc/task/taskmodule.cc) | Task class and Python integration |

Program execution couples interpreter read-ahead with an execution queue. A command entering a channel is not equivalent to physical completion. Manual jogging does not require parsing a G-code file; MDI uses interpreter actions without being the same lifecycle as an automatic program.

## Auxiliary I/O

[iotask](../../emc/iotask/) contains [ioControl.cc](../../emc/iotask/ioControl.cc) and [ioControl_v2.cc](../../emc/iotask/ioControl_v2.cc). They coordinate auxiliary operations such as tool preparation/change and coolant, exchange status with Task, and expose HAL connections for external logic. Configuration determines the selected implementation.

A tool change can require multiple request/acknowledgement steps. The I/O coordinator owns that protocol, while [tooldata](configuration.md) owns tool records. Motion-synchronized outputs have a separate path through Motion/trajectory planning; `iotask/` is not the owner of every machine I/O signal.

## Boundary

Task schedules operations; [Motion](motion.md) performs cyclic motion work. The product Controller's ownership and request rules sit above the native API and do not replace Task's execution constraints.
