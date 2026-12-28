# Native messages and Python access

[中文版](interfaces.zh.md)

[EMC overview](README.md)

## nml_intf

[nml_intf](../../emc/nml_intf/) defines LinuxCNC-specific commands, status objects, and canonical actions. [libnml](../libnml_docs/README.md) supplies the underlying messaging machinery.

| Source | Contract |
| --- | --- |
| [emc.hh](../../emc/nml_intf/emc.hh), [emc_nml.hh](../../emc/nml_intf/emc_nml.hh) | Native command/status definitions |
| [emc.cc](../../emc/nml_intf/emc.cc) | Message-format handling |
| [canon.hh](../../emc/nml_intf/canon.hh) | Interpreter canonical-action contract |
| [interpl.hh](../../emc/nml_intf/interpl.hh), [interpl.cc](../../emc/nml_intf/interpl.cc) | Interpreter action-list support |
| [emcpose.h](../../emc/nml_intf/emcpose.h), [emcpos.h](../../emc/nml_intf/emcpos.h) | Native pose representations |
| [emctool.h](../../emc/nml_intf/emctool.h) | Tool-related definitions |

These contracts are internal to native LinuxCNC. An application protocol field should not automatically become a new NML message or a direct shared-memory write.

## python-interface

[emcmodule.cc](../../emc/usr_intf/python-interface/emcmodule.cc) implements the compiled `linuxcnc` Python extension. The caller uses Python; the channels and bindings are C++.

| API | Purpose |
| --- | --- |
| `linuxcnc.command()` | Submit native control commands |
| `linuxcnc.stat()` | Poll native status |
| `linuxcnc.error_channel()` | Consume native error/operator messages |
| `linuxcnc.ini()` | Read INI values |
| `linuxcnc.positionlogger` | Existing native preview/position-log support |

This extension is separate from the [gcode extension](interpreter.md) used for interpretation and the [hal extension](../hal_docs/core-library.md) used for HAL access. Installing Python alone does not provide these compiled modules.

In the product architecture, the Controller/service owns command ordering and control ownership. UI processes communicate through the application bridge and service protocol. They should not bypass that owner by creating competing native command writers.
