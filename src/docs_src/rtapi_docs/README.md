# RTAPI runtime abstraction

[中文版](README.zh.md)

[Source guide](../README.md) · [Source](../../rtapi/)

RTAPI supplies low-level runtime facilities used by HAL and native real-time modules. ULAPI provides corresponding user-space access where supported. Backend availability depends on the build and runtime; the presence of several implementations does not mean they run together.

## Interfaces

| Entry | Responsibility |
| --- | --- |
| [rtapi.h](../../rtapi/rtapi.h) | Module lifecycle, logging, timing, task, priority, and shared-memory interfaces |
| [rtapi_app.h](../../rtapi/rtapi_app.h) | Module entry/exit and application integration |
| [rtapi_mutex.h](../../rtapi/rtapi_mutex.h), [rtapi_atomic.h](../../rtapi/rtapi_atomic.h) | Synchronization primitives |
| [rtapi_io.h](../../rtapi/rtapi_io.h), [rtapi_pci.h](../../rtapi/rtapi_pci.h), [rtapi_parport.h](../../rtapi/rtapi_parport.h) | Device-access abstractions |
| [rtapi_math.h](../../rtapi/rtapi_math.h) and other `rtapi_*.h` headers | Runtime-compatible math, types, strings, and platform support |

Representative APIs include `rtapi_init/exit`, `rtapi_task_new/start/delete`, `rtapi_clock_set_period`, and `rtapi_shmem_new/getptr/delete`. Call-context and backend restrictions are documented in the headers; they are not interchangeable with ordinary Python threading operations.

## Implementations

[uspace_rtapi_app.cc](../../rtapi/uspace_rtapi_app.cc) implements the user-space real-time module host and runtime support. [uspace_ulapi.c](../../rtapi/uspace_ulapi.c) supplies user-space access. `rtai_rtapi.c`, `rtai_ulapi.c`, `uspace_rtai.cc`, and `uspace_xenomai.cc` contain alternate backend support.

[Submakefile](../../rtapi/Submakefile) and [meson.build](../../rtapi/meson.build) show build integration. Historical examples are grouped under [examples](../../rtapi/examples/); see [example guide](examples.md) for each directory and compatibility limits.

RTAPI supplies scheduling and memory mechanisms. It does not parse G-code, select machine geometry, or define application control ownership.
