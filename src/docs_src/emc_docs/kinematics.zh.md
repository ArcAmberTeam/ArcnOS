# 运动学：轴与关节

[English](kinematics.md)

[EMC 总览](README.zh.md) · [源码目录](../../emc/kinematics/)

运动学负责在机器关节位置与刀具/工作空间轴坐标之间转换。关节表示机械驱动自由度，轴坐标描述目标位姿，两者的数量和映射不一定相同。

[kinematics.h](../../emc/kinematics/kinematics.h) 声明 `kinematicsForward`、`kinematicsInverse`、`kinematicsType` 及切换、映射支持，由 Motion 调用所选实现。

| 入口 | 负责范围 |
| --- | --- |
| [trivkins.c](../../emc/kinematics/trivkins.c) | 近似直接对应的轴/关节映射 |
| [corexykins.c](../../emc/kinematics/corexykins.c) | CoreXY 坐标转换 |
| [xyzac-trt-kins.c](../../emc/kinematics/xyzac-trt-kins.c)、[xyzbc-trt-kins.c](../../emc/kinematics/xyzbc-trt-kins.c) | 特定旋转工作台结构 |
| [genserkins.c](../../emc/kinematics/genserkins.c)、[pumakins.c](../../emc/kinematics/pumakins.c)、[scarakins.c](../../emc/kinematics/scarakins.c) | 串联机器人运动学 |
| [genhexkins.c](../../emc/kinematics/genhexkins.c)、[lineardeltakins.c](../../emc/kinematics/lineardeltakins.c) | 并联机构 |
| [switchkins.c](../../emc/kinematics/switchkins.c)、[kins_util.c](../../emc/kinematics/kins_util.c) | 切换和公共映射支持 |
| [cubic.c](../../emc/kinematics/cubic.c) | 原生运动代码使用的三次插值支持 |

具体实现由机器配置和构建选择；文件名不能单独确定某台机器所需的几何关系和参数，不能仅凭“五轴”就选定运动学模型。

本模块负责坐标变换，轨迹时间推进归 [tp](motion.zh.md)，设备适配归 [HAL 驱动](../hal_docs/drivers.zh.md)，机械可视化示例见 [vismach](../hal_docs/user-components.zh.md)。
