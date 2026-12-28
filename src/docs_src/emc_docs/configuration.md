# Native configuration and tool data

[中文版](configuration.zh.md)

[EMC overview](README.md)

## ini

[ini](../../emc/ini/) applies machine configuration to native subsystems. [emcIniFile.hh](../../emc/ini/emcIniFile.hh) and [emcIniFile.cc](../../emc/ini/emcIniFile.cc) specialize the lower-level INI reader.

| Files | Responsibility |
| --- | --- |
| [initraj.cc](../../emc/ini/initraj.cc) | Trajectory-level configuration |
| [iniaxis.cc](../../emc/ini/iniaxis.cc) | Axis settings |
| [inijoint.cc](../../emc/ini/inijoint.cc) | Joint settings, including relevant motion/homing configuration |
| [inispindle.cc](../../emc/ini/inispindle.cc) | Spindle configuration |
| [inihal.cc](../../emc/ini/inihal.cc) | HAL-facing INI configuration support |
| [update_ini.py](../../emc/ini/update_ini.py) | Native INI migration utility |

The general parser is in [libnml/inifile](../libnml_docs/support.md). Parsing a value and applying its machine-specific meaning are different responsibilities. Configuration wizards generate files; these native modules consume configuration.

## tooldata

[tooldata](../../emc/tooldata/) stores and exchanges tool records. [tooldata.hh](../../emc/tooldata/tooldata.hh) exposes functions for record lookup/update, loading/saving, and database cooperation.

| Source | Role |
| --- | --- |
| [tooldata_common.cc](../../emc/tooldata/tooldata_common.cc) | Shared tool-table parsing and management |
| [tooldata_mmap.cc](../../emc/tooldata/tooldata_mmap.cc) | Memory-mapped storage implementation |
| [tooldata_nml.cc](../../emc/tooldata/tooldata_nml.cc) | Alternative NML-associated storage implementation |
| [tooldata_db.cc](../../emc/tooldata/tooldata_db.cc) | External tool-database integration |
| [tool_mmap_read.cc](../../emc/tooldata/tool_mmap_read.cc), [tool_watch.cc](../../emc/tooldata/tool_watch.cc) | Tool-data inspection utilities |

[Submakefile](../../emc/tooldata/Submakefile) selects the storage implementation using `TOOL_NML_FLAG`. These are alternatives behind the tool-data capability, not two tool services to start together. Physical tool-change handshakes remain in [iotask](execution.md).
