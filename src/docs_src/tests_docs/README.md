# Source-local historical diagnostics

[中文版](README.zh.md)

[Source guide](../README.md) · [Source](../../tests/)

`src/tests/` contains [mathtest.c](../../tests/mathtest.c), a historical diagnostic for unresolved mathematical symbols in loadable kernel modules. It exercises math calls and includes kernel-module headers. It is not the complete LinuxCNC regression suite.

| Location | Meaning |
| --- | --- |
| [src/tests](../../tests/) | This source-local math diagnostic |
| [tests](../../../tests/) at repository root | Native regression scenarios and support |
| [unit_tests](../../../unit_tests/) at repository root | Native unit-test sources |
| [app](../../../app/) module test directories | Product application tests, owned by their respective modules |
| [.github/ci](../../../.github/ci/) | Current CI verification entry points |

The same directory name can refer to different owners. For example, `app/launcher/tests/` checks application startup behavior, while `src/tests/mathtest.c` concerns native kernel math symbols.

This file's historical kernel assumptions must not be treated as current backend compatibility. Builds and source tests run only in GitHub-hosted CI; do not compile, insert, or execute this module as part of reading the source guide.
