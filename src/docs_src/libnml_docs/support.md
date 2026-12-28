# INI parsing, pose mathematics, and list support

[中文版](support.zh.md)

[Library overview](README.md)

## inifile

[inifile](../../libnml/inifile/) provides a reusable INI reader. [inifile.hh](../../libnml/inifile/inifile.hh) declares `IniFile`; `inifile.cc` implements parsing, `inifile.h` supplies the C-facing interface, and `inivar.cc` implements the value-query tool.

The parser handles file structure and value access. Axis, joint, trajectory, and spindle meanings are applied by [emc/ini](../emc_docs/configuration.md). Keeping these layers separate lets multiple native callers reuse parsing without inheriting machine configuration policy.

## posemath

[posemath](../../libnml/posemath/) provides vector, rotation, pose, and geometric calculations. [posemath.h](../../libnml/posemath/posemath.h) is a principal interface; `_posemath.c` and `posemath.cc` contain C/C++ implementations, while `gomath.c/.h` and `sincos.c/.h` provide additional math support.

Motion, trajectory planning, kinematics, and other native consumers use these primitives. A pose operation is a mathematical operation; it does not determine which machine's kinematic model or coordinate frame is correct.

## linklist

[linklist](../../libnml/linklist/) contains `linklist.hh` and `linklist.cc`, supporting linked-list storage used by the native libraries. This is an existing implementation support module, not a new application-wide utility layer.

Build fragments remain the source of truth for which objects enter which library. These helpers do not own UI behavior or network-service lifecycle.
