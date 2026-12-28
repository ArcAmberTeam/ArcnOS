# Native messaging and support libraries

[中文版](README.zh.md)

[Source guide](../README.md) · [Source](../../libnml/)

`libnml/` contains both native communication infrastructure and supporting libraries. Not everything in the directory is a message transport.

| Directory | Responsibility | Details |
| --- | --- | --- |
| [nml](../../libnml/nml/) | Neutral Message Language channels and message classes | [Messaging](messaging.md) |
| [cms](../../libnml/cms/) | Communication Management System, configuration, encoding, and servers | [Messaging](messaging.md) |
| [buffer](../../libnml/buffer/) | Local, shared-memory, and TCP-backed buffer implementations | [Messaging](messaging.md) |
| [os_intf](../../libnml/os_intf/) | OS wrappers for shared memory, semaphores, and timing | [Messaging](messaging.md) |
| [rcs](../../libnml/rcs/) | Common RCS declarations, diagnostics, and exit support | [Messaging](messaging.md) |
| [inifile](../../libnml/inifile/) | General INI parsing | [Configuration and mathematics](support.md) |
| [posemath](../../libnml/posemath/) | Pose, rotation, vector, and geometry operations | [Configuration and mathematics](support.md) |
| [linklist](../../libnml/linklist/) | Linked-list support used by native library code | [Configuration and mathematics](support.md) |

LinuxCNC-specific message definitions live in [emc/nml_intf](../emc_docs/interfaces.md). This library supplies generic mechanisms underneath those definitions. Its native channel configuration is separate from the product service's Unix socket protocol.

Read [Submakefile](../../libnml/Submakefile) and each child build fragment to understand actual library composition. Directory names describe source ownership, not necessarily a one-directory-to-one-shared-library mapping.
