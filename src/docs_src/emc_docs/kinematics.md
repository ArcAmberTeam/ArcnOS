# Kinematics: axes and joints

[中文版](kinematics.zh.md)

[EMC overview](README.md) · [Source](../../emc/kinematics/)

Kinematics converts between machine joint positions and tool/workspace axis coordinates. A joint is a mechanical degree of actuation; an axis coordinate describes the commanded pose. Their counts and mapping need not be identical.

[kinematics.h](../../emc/kinematics/kinematics.h) declares `kinematicsForward`, `kinematicsInverse`, `kinematicsType`, and switching/mapping support. Motion calls the selected implementation.

| Entry | Area |
| --- | --- |
| [trivkins.c](../../emc/kinematics/trivkins.c) | Identity-style axis/joint mappings |
| [corexykins.c](../../emc/kinematics/corexykins.c) | CoreXY coordinate transformation |
| [xyzac-trt-kins.c](../../emc/kinematics/xyzac-trt-kins.c), [xyzbc-trt-kins.c](../../emc/kinematics/xyzbc-trt-kins.c) | Specific rotary-table machine geometries |
| [genserkins.c](../../emc/kinematics/genserkins.c), [pumakins.c](../../emc/kinematics/pumakins.c), [scarakins.c](../../emc/kinematics/scarakins.c) | Serial-robot kinematics |
| [genhexkins.c](../../emc/kinematics/genhexkins.c), [lineardeltakins.c](../../emc/kinematics/lineardeltakins.c) | Parallel mechanisms |
| [switchkins.c](../../emc/kinematics/switchkins.c), [kins_util.c](../../emc/kinematics/kins_util.c) | Switching and shared mapping support |
| [cubic.c](../../emc/kinematics/cubic.c) | Cubic interpolation support in the native motion code |

Machine configuration and the build select an implementation; a filename is not sufficient to determine the correct geometry or parameters for a machine. A five-axis configuration cannot be selected solely from its axis count.

This module owns coordinate transformation. Trajectory timing belongs to [tp](motion.md), electrical/device adaptation to [HAL drivers](../hal_docs/drivers.md), and visualization examples to [vismach](../hal_docs/user-components.md).
