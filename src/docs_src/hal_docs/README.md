# HAL: library, components, drivers, and tools

[中文版](README.zh.md)

[Source guide](../README.md) · [Source](../../hal/)

HAL connects components through typed pins and signals and arranges execution functions in threads. It includes both real-time and user-space capabilities; the HAL name alone does not imply a real-time execution guarantee.

| Area | Responsibility | Details |
| --- | --- | --- |
| Root library | Component registration, shared data, pins, signals, parameters, functions, and threads | [Core library](core-library.md) |
| [components](../../hal/components/) | Reusable control, filtering, logic, and signal-generation components | [Components](components.md) |
| [drivers](../../hal/drivers/) | Device interfaces and associated resources | [Drivers](drivers.md) |
| [user_comps](../../hal/user_comps/) | User-space device adapters, panels, and visualization programs | [User components](user-components.md) |
| [classicladder](../../hal/classicladder/) | Ladder-logic calculation, editing, and protocol support | [ClassicLadder](classicladder.md) |
| [utils](../../hal/utils/) | Configuration, inspection, acquisition, and component-generation tools | [Tools](tools.md) |

## A typical data path

A driver publishes feedback through output pins. A control component reads that feedback and a command input, calculates an output, and passes it through a signal to the driver's command pin. Motion can provide command positions and consume feedback through the same HAL model.

The actual path depends on the loaded components, signal connections, thread periods, and function order. A HAL file configures that graph; it is not the implementation of HAL itself.

The public native interface is [hal.h](../../hal/hal.h). [hal_priv.h](../../hal/hal_priv.h) is internal. Existing native tools/runtime code have scoped internal access, but that does not make private structures an application API. Ownership rules are in [hal/AGENTS.md](../../hal/AGENTS.md).
