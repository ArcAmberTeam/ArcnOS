# Native source guide

[中文版](README.zh.md)

This guide explains the responsibilities, source entry points, and relationships of the directories under [src](../). Start with the module table, then follow the detailed pages. The [directory index](directory-index.md) covers nested source and resource directories.

## Module map

| Source directory | Responsibility | Detailed guide |
| --- | --- | --- |
| [emc](../emc/) | Task execution, G-code interpretation, trajectory planning, motion, kinematics, and native interfaces | [EMC](emc_docs/README.md) |
| [hal](../hal/) | Hardware abstraction library, control components, device drivers, and inspection tools | [HAL](hal_docs/README.md) |
| [libnml](../libnml/) | Native messaging, INI parsing, pose mathematics, and OS support | [Support libraries](libnml_docs/README.md) |
| [rtapi](../rtapi/) | Runtime abstraction for real-time modules and user-space access | [RTAPI](rtapi_docs/README.md) |
| [m4](../m4/) | Autoconf dependency and compiler detection macros | [Build macros](m4_docs/README.md) |
| [module_helper](../module_helper/) | Restricted native kernel-module loading helper | [Module helper](module_helper_docs/README.md) |
| [po](../po/) | Native application translation catalogs | [Translations](po_docs/README.md) |
| [tests](../tests/) | Historical kernel math-symbol diagnostic source | [Source diagnostics](tests_docs/README.md) |
| [docs_src](./) | This bilingual source-navigation documentation | [Directory index](directory-index.md) |

## How the pieces cooperate

```text
Application controller -> linuxcnc Python extension -> NML -> Task
Task -> G-code interpreter -> canonical actions -> Task execution queue
Task -> motion shared-memory interface -> real-time Motion
Motion -> trajectory planner + kinematics -> HAL pins/functions
HAL components and drivers <-> device command/feedback
RTAPI supplies runtime facilities to HAL and real-time modules.
```

This is a responsibility map, not a statement that every command passes through every box. Manual jogging, auxiliary I/O, and program preview have their own paths. The [execution guide](emc_docs/execution.md) explains these distinctions.

The product UI and service are owned by [app](../../app/). Native code here continues to own interpretation and real-time control. NML channels and Task-to-Motion shared memory are different communication mechanisms; the application's Unix socket is another separate interface.

## Reading and verification

Use [build and source conventions](build.md) to understand Makefiles, generated sources, and verification boundaries. Source links identify implementation locations, not evidence that a feature is installed or active on a machine. Existing machine configuration selects runtime modules and devices.

English pages use `.md`; Chinese counterparts use `.zh.md`. Keep the same base name and source references in both versions. Project-wide architecture and permissions remain defined by [AGENT.md](../../AGENT.md).
