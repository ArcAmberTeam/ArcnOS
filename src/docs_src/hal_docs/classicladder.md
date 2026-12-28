# ClassicLadder logic and tools

[中文版](classicladder.zh.md)

[HAL overview](README.md) · [Source](../../hal/classicladder/)

ClassicLadder implements ladder-logic evaluation and associated editing/monitoring. Its directory includes calculation, project representation, UI, and communications rather than only a graphical editor.

| Source group | Purpose |
| --- | --- |
| `calc.c`, `arithm_eval.c`, `calc_sequential.c` | Ladder, arithmetic, and sequential-logic evaluation |
| `arrays.c`, `vars_access.c`, `vars_names.c`, `symbols.c` | Program data, variables, and symbols |
| `files.c`, `files_project.c`, `files_sequential.c` | Project persistence |
| `classicladder.c`, `emc_mods.c` | Program/HAL integration |
| `classicladder_gtk.c`, `edit*.c`, `drawing*.c`, `manager*.c` | GTK editing, drawing, and management |
| `protocol_modbus_master.c`, `protocol_modbus_slave.c`, `serial_linux.c`, `socket*.c` | Modbus and serial/socket support |

[projects_examples](../../hal/classicladder/projects_examples/) contains `.clp` projects illustrating sections, sequential logic, indexed variables, subroutines, and Modbus use.

[Submakefile](../../hal/classicladder/Submakefile) conditionally builds the GTK2 application. The HAL-side real-time component is also represented by [classicladder/module_hal.c](../../hal/classicladder/module_hal.c) in the broader native build. UI availability and calculation execution are separate concerns.

ClassicLadder is one way to implement auxiliary logic through HAL. It does not replace G-code interpretation or the coordinated-motion planner.
