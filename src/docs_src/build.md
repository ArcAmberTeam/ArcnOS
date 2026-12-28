# Build and source conventions

[中文版](build.zh.md)

[Source guide](README.md)

## Files directly under src

| Entry | Purpose |
| --- | --- |
| [Makefile](../Makefile) | Native build coordination, module inclusion, linking, installation, and generated-file rules |
| [configure.ac](../configure.ac) | Autoconf feature, dependency, and platform checks |
| [autogen.sh](../autogen.sh) | Autotools preparation entry |
| [Makefile.inc.in](../Makefile.inc.in) | Template for configured build variables |
| [Makefile.modinc.in](../Makefile.modinc.in) | Build-variable template for external modules |
| [Submakefile.skel](../Submakefile.skel) | Example structure for a native module's build fragment |
| [meson.build](../meson.build) | Source-root contribution to the repository's Meson graph |
| [CodingStyle](../CodingStyle) | Native coding conventions |
| [doxconfig](../doxconfig) | Doxygen configuration |
| [modsilent.py](../modsilent.py), [move-if-change](../move-if-change) | Build helpers for output handling and conditional file replacement |

A module's `Submakefile` contributes source lists, flags, dependencies, and targets to the enclosing build. It is not generally a standalone build entry. Read the selected build graph to determine which optional targets are enabled; a directory's presence does not guarantee that all of it is compiled.

## Source and generated artifacts

C/C++ headers define native interfaces. Python files can be command tools, GUI code, or generators. HAL `.comp` files describe component interfaces and implementation, and are processed by [halcompile](hal_docs/tools.md). HDL and firmware resources stay with their owning driver; they are not native C/C++ libraries.

Native Make commonly places outputs in repository siblings such as `bin/`, `lib/`, `include/`, and `rtlib/`, with intermediates under `src/objects/`. These are distinct from this documentation tree. Root [CMakeLists.txt](../../CMakeLists.txt) coordinates the product application build; it is not a replacement for the native source build.

## Verification boundary

Follow [AGENT.md](../../AGENT.md): builds and source tests run only in GitHub-hosted CI. Do not execute local or target builds, source tests, or real-time examples while following this guide. Documentation can be checked statically for link validity, directory coverage, and whitespace.

The native CI entry is [.github/ci/native-check.sh](../../.github/ci/native-check.sh), with scopes for HAL, motion, drivers, task, interpreter, and Python extensions. Build/import checks establish software properties, not target timing, device behavior, or motion acceptance.
