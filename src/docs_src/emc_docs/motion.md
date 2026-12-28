# Real-time motion and trajectory planning

[中文版](motion.zh.md)

[EMC overview](README.md)

## motion

[motion](../../emc/motion/) handles motion commands and periodic control. It combines trajectory planning, kinematics, jogging, homing, limits, and feedback.

| Source | Responsibility |
| --- | --- |
| [motion.c](../../emc/motion/motion.c) | Module setup, HAL exports, and lifecycle |
| [command.c](../../emc/motion/command.c) | Processes commands received by the motion subsystem |
| [control.c](../../emc/motion/control.c) | Cyclic calculations and motion-state updates |
| [homing.c](../../emc/motion/homing.c), [homing.h](../../emc/motion/homing.h), [homemod.c](../../emc/motion/homemod.c) | Homing state logic, interface, and module wrapper |
| [axis.c](../../emc/motion/axis.c), [simple_tp.c](../../emc/motion/simple_tp.c) | Axis handling and simpler motion-planning support |
| [usrmotintf.cc](../../emc/motion/usrmotintf.cc) | User-space interface to motion shared memory |
| [motion.h](../../emc/motion/motion.h), [motion_struct.h](../../emc/motion/motion_struct.h) | Motion data and shared structure definitions |

The shared-memory path carries command/status data between user space and the motion module. It differs from NML channels used between native user-space clients and Task. HAL exposes motion inputs and outputs; periodic function ordering determines when feedback is read and commands are propagated.

## tp

[tp](../../emc/tp/) owns trajectory-segment queues and coordinated path progression.

| Source | Responsibility |
| --- | --- |
| [tp.h](../../emc/tp/tp.h), [tp.c](../../emc/tp/tp.c) | Planner API and implementation, including `tpAddLine`, `tpAddCircle`, and `tpRunCycle` |
| [tc.c](../../emc/tp/tc.c), [tcq.c](../../emc/tp/tcq.c) | Segment representation/operations and queue management |
| [blendmath.c](../../emc/tp/blendmath.c), [spherical_arc.c](../../emc/tp/spherical_arc.c) | Blending and geometric calculations |
| [tpmod.c](../../emc/tp/tpmod.c) | Planner module integration |

The interpreter describes intended operations; the planner advances those operations subject to configured velocity, acceleration, and blending conditions. Kinematics then relates path coordinates to joints. A change to GUI refresh rate does not change the required servo-cycle execution.

## motion-logger

[motion-logger.c](../../emc/motion-logger/motion-logger.c) attaches to motion shared memory through RTAPI and logs received commands. This diagnostic endpoint is not physical feedback and cannot establish actual movement. Its historical README uses loose NML terminology; the implementation's `rtapi_shmem_new` identifies the relevant mechanism.
