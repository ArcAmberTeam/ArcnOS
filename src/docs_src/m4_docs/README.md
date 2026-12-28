# Autoconf macro library

[中文版](README.zh.md)

[Source guide](../README.md) · [Source](../../m4/)

`m4/` contains macros consumed by the native Autoconf configuration process. These files help determine whether compilers and dependencies satisfy build requirements; they do not execute machine-control logic.

| File | Purpose |
| --- | --- |
| [ax_boost_base.m4](../../m4/ax_boost_base.m4) | Locate/check Boost |
| [ax_boost_python.m4](../../m4/ax_boost_python.m4) | Boost.Python dependency checks |
| [ax_cxx_compile_stdcxx.m4](../../m4/ax_cxx_compile_stdcxx.m4) | General C++ language-standard feature checks |
| [ax_cxx_compile_stdcxx_17.m4](../../m4/ax_cxx_compile_stdcxx_17.m4) | C++17-specific macro entry |
| [ax_python.m4](../../m4/ax_python.m4) | Python detection support |
| [ax_python_devel.m4](../../m4/ax_python_devel.m4) | Python development headers/library checks |
| [ax_require_defined.m4](../../m4/ax_require_defined.m4) | Ensure required macros exist |

[configure.ac](../../configure.ac) is the consumer that selects and combines checks; [autogen.sh](../../autogen.sh) participates in preparing the generated configure machinery. A successful dependency check establishes build prerequisites, not installed-machine operation.

There are no child source directories here. See [build conventions](../build.md) for the CI-only execution boundary.
