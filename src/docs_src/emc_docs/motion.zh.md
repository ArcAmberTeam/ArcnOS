# 实时运动与轨迹规划

[English](motion.md)

[EMC 总览](README.zh.md)

## motion

[motion](../../emc/motion/) 处理运动命令与周期控制，将轨迹规划、运动学、点动、回零、限位及反馈连接起来。

| 源码 | 职责 |
| --- | --- |
| [motion.c](../../emc/motion/motion.c) | 模块初始化、HAL 导出及生命周期 |
| [command.c](../../emc/motion/command.c) | 处理运动子系统收到的命令 |
| [control.c](../../emc/motion/control.c) | 周期计算和运动状态更新 |
| [homing.c](../../emc/motion/homing.c)、[homing.h](../../emc/motion/homing.h)、[homemod.c](../../emc/motion/homemod.c) | 回零状态逻辑、接口及模块封装 |
| [axis.c](../../emc/motion/axis.c)、[simple_tp.c](../../emc/motion/simple_tp.c) | 轴处理与较简单的运动规划支持 |
| [usrmotintf.cc](../../emc/motion/usrmotintf.cc) | 用户态访问运动共享内存的接口 |
| [motion.h](../../emc/motion/motion.h)、[motion_struct.h](../../emc/motion/motion_struct.h) | 运动数据与共享结构定义 |

共享内存负责用户态与运动模块之间的命令/状态交换，与原生用户态客户端到 Task 的 NML 通道不同。HAL 对外暴露运动输入输出；周期函数的执行顺序决定何时读取反馈、何时传递命令。

## tp

[tp](../../emc/tp/) 管理轨迹段队列及协调运动路径的推进。

| 源码 | 职责 |
| --- | --- |
| [tp.h](../../emc/tp/tp.h)、[tp.c](../../emc/tp/tp.c) | 规划器 API 与实现，包括 `tpAddLine`、`tpAddCircle`、`tpRunCycle` |
| [tc.c](../../emc/tp/tc.c)、[tcq.c](../../emc/tp/tcq.c) | 轨迹段表达、操作及队列管理 |
| [blendmath.c](../../emc/tp/blendmath.c)、[spherical_arc.c](../../emc/tp/spherical_arc.c) | 衔接与几何计算 |
| [tpmod.c](../../emc/tp/tpmod.c) | 规划器模块集成 |

解释器描述要执行的操作；规划器根据速度、加速度和衔接条件逐周期推进；运动学再将路径坐标与关节位置关联起来。界面刷新率改变，不会改变伺服周期必须承担的工作。

## motion-logger

[motion-logger.c](../../emc/motion-logger/motion-logger.c) 通过 RTAPI 连接运动共享内存，记录收到的命令。这个诊断端点不提供真实设备反馈，不能证明实际运动。历史 README 对 NML 的表述较宽泛，应以实现中的 `rtapi_shmem_new` 判断所用机制。
