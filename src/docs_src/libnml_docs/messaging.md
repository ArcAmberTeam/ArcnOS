# NML messaging layers

[中文版](messaging.zh.md)

[Library overview](README.md)

## Channel and storage layers

[nml](../../libnml/nml/) provides the caller-facing native messaging classes. [nml.hh](../../libnml/nml/nml.hh) and [nml.cc](../../libnml/nml/nml.cc) define and implement channels. `nmlmsg.*` defines base messages; `cmd_msg.*` and `stat_msg.*` provide command/status message support; `nml_srv.*` and `nmldiag.*` cover servers and diagnostics.

[cms](../../libnml/cms/) handles the underlying communication-management layer. `cms.hh/.cc` provides its central interface; `cms_cfg.*` handles configuration; `cms_up.*` and related updater implementations support data encoding; `cms_srv.*` and `tcp_srv.cc` handle server operations.

[buffer](../../libnml/buffer/) implements storage/transport choices:

| Entry | Role |
| --- | --- |
| `locmem.*` | Local memory |
| `shmem.*` | Shared-memory buffer |
| `tcpmem.*` | TCP-backed access |
| `physmem.*` | Physical-memory abstraction |
| `memsem.*` | Memory semaphore support |
| `sendn.*`, `recvn.*` | Socket transfer helpers |
| `phantom.*` | Placeholder buffer implementation |

The selected channel configuration determines which mechanism is used. NML is not synonymous with TCP, and shared memory used by NML is not the dedicated Motion command/status structure.

## Operating-system and common support

[os_intf](../../libnml/os_intf/) wraps native facilities with `shm.*`, `sem.*`, `timer.*` and lower-level C implementations. [rcs](../../libnml/rcs/) provides common declarations in `rcs.hh`, output handling in `rcs_print.*`, and exit support in `rcs_exit.*`.

To trace a control message, start with its definition in `emc/nml_intf/`, follow its NML channel usage, and then inspect the configured CMS/buffer implementation. These libraries transport and represent data; machine execution policy remains in the calling control modules.
