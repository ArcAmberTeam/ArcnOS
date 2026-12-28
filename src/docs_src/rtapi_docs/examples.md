# Historical RTAPI examples

[中文版](examples.zh.md)

[RTAPI overview](README.md) · [Source](../../rtapi/examples/)

These small examples illustrate runtime concepts. Some use historical APIs or hardware assumptions that are not available on every current backend. Read them as examples, not as verified deployment instructions.

| Directory | Files | Demonstrated concept |
| --- | --- | --- |
| [extint](../../rtapi/examples/extint/) | `extint.c` | External interrupt handling using a parallel-port-oriented example |
| [fifo](../../rtapi/examples/fifo/) | `fifotask.c`, `fifousr.c`, `common.h` | FIFO exchange between real-time and user-space sides |
| [semaphore](../../rtapi/examples/semaphore/) | `master.c`, `slave.c`, `common.h`, README | Task coordination with a semaphore |
| [shmem](../../rtapi/examples/shmem/) | `shmemtask.c`, `shmemusr.c`, `common.h` | Shared-memory communication |
| [timer](../../rtapi/examples/timer/) | `timertask.c` | Periodic task timing |

The paired task/user examples define shared data in `common.h`. Their initialization and cleanup show resource ownership, while the active loops demonstrate runtime use.

Running these examples may start real-time work or access devices. Repository policy allows source builds/tests only in GitHub-hosted CI and does not authorize real-time startup. Static reading of these examples does not establish backend compatibility or latency measurements.
