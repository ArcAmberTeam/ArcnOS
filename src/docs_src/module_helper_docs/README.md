# Native kernel-module helper

[中文版](README.zh.md)

[Source guide](../README.md) · [Source](../../module_helper/)

`module_helper/` contains the native helper for restricted kernel-module insertion/removal. It serves LinuxCNC runtime integration where that backend requires kernel modules; it is separate from product application updating.

| File | Role |
| --- | --- |
| [module_helper.c](../../module_helper/module_helper.c) | Argument validation, permitted module/path checks, and module-operation dispatch |
| [Submakefile](../../module_helper/Submakefile) | Conditional build of `linuxcnc_module_helper` |
| [tests](../../module_helper/tests) | Historical shell checks for accepted/rejected arguments; this is a file, not a subdirectory |

The implementation has explicit module, path, and extension checks, including configured module locations. The native installation rules provide privileged installation where applicable. The exact installed privilege state and selected runtime must be checked separately; source code alone does not establish either.

`Submakefile` contributes this target to [src/Makefile](../../Makefile) rather than owning an independent build. The historical `tests` file is not a current acceptance result and must not be run locally under repository rules.

This helper is not a generic shell, deployment service, or mechanism for application code to load arbitrary kernel modules. RTAPI backend selection and module loading belong to the native runtime.
