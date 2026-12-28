# EMC：机床控制逻辑与原生接口

[English](README.md)

[源码总览](../README.zh.md) · [源码目录](../../emc/)

EMC 是 LinuxCNC 保留在源码路径中的历史名称，原意为 Enhanced Machine Controller。该目录同时承载数控执行核心和原生用户界面工具。

| 目录 | 职责 | 进一步阅读 |
| --- | --- | --- |
| [task](../../emc/task/) | 非实时命令协调与程序执行 | [执行链路](execution.zh.md) |
| [rs274ngc](../../emc/rs274ngc/) | G/M-code 解释及规范动作生成 | [解释器](interpreter.zh.md) |
| [tp](../../emc/tp/) | 轨迹段队列、速度规划及衔接 | [运动与规划](motion.zh.md) |
| [motion](../../emc/motion/) | 周期运动计算、点动、回零及命令/状态交换 | [运动与规划](motion.zh.md) |
| [kinematics](../../emc/kinematics/) | 关节位置与轴坐标之间的转换 | [运动学](kinematics.zh.md) |
| [iotask](../../emc/iotask/) | 换刀及辅助 I/O 握手 | [执行链路](execution.zh.md) |
| [ini](../../emc/ini/) | 将机器 INI 配置应用到原生子系统 | [配置与刀具](configuration.zh.md) |
| [tooldata](../../emc/tooldata/) | 刀具表存储及数据库集成 | [配置与刀具](configuration.zh.md) |
| [nml_intf](../../emc/nml_intf/) | LinuxCNC 消息、规范动作接口及公共定义 | [接口](interfaces.zh.md) |
| [pythonplugin](../../emc/pythonplugin/) | 解释器和 Task 共用的嵌入式 Python 支持 | [解释器](interpreter.zh.md) |
| [canterp](../../emc/canterp/) | 解释打印形式的规范动作命令文件 | [解释器](interpreter.zh.md) |
| [sai](../../emc/sai/) | 独立 RS274 解释器程序 | [解释器](interpreter.zh.md) |
| [motion-logger](../../emc/motion-logger/) | 记录运动命令的诊断替代端点 | [运动与规划](motion.zh.md) |
| [usr_intf](../../emc/usr_intf/) | Python 绑定、原生界面、配置向导和工具 | [用户接口](user-interfaces.zh.md) |

根层的 [linuxcnc.h](../../emc/linuxcnc.h) 和 [Submakefile](../../emc/Submakefile) 提供公共声明及构建集成。Task 与解释器主要使用 C++，实时运动与规划主要使用 C。目录按功能划分，因此同一模块可以混合多种语言。

查 G-code 行为先看 `rs274ngc/` 与 `task/`；查伺服周期或回零先看 `motion/`；查机器配置如何生成则看 `usr_intf/` 中对应向导。产品 Vue/Electron 功能位于 `app/desktop/`。
