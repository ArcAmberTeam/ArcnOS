# HAL：核心库、组件、驱动与工具

[English](README.md)

[源码总览](../README.zh.md) · [源码目录](../../hal/)

HAL 通过有类型的引脚和信号连接组件，并将执行函数安排到线程中。它同时支持实时与用户态能力，不能仅凭“HAL”这个名称判断某功能具有实时保证。

| 区域 | 职责 | 详解 |
| --- | --- | --- |
| 根层核心库 | 组件注册、共享数据、引脚、信号、参数、函数及线程 | [核心库](core-library.zh.md) |
| [components](../../hal/components/) | 可复用的控制、滤波、逻辑及信号生成组件 | [组件](components.zh.md) |
| [drivers](../../hal/drivers/) | 设备接口及配套资源 | [驱动](drivers.zh.md) |
| [user_comps](../../hal/user_comps/) | 用户态设备适配、面板及可视化程序 | [用户态组件](user-components.zh.md) |
| [classicladder](../../hal/classicladder/) | 梯形图逻辑计算、编辑及协议支持 | [ClassicLadder](classicladder.zh.md) |
| [utils](../../hal/utils/) | 配置、观测、采样及组件生成工具 | [工具](tools.zh.md) |

## 典型数据路径

驱动通过输出引脚发布反馈；控制组件读取反馈和命令输入，计算输出，再经信号传到驱动的命令引脚。Motion 也通过这套 HAL 模型提供位置命令、消费反馈。

实际链路取决于加载的组件、信号连接、线程周期和函数顺序。HAL 文件配置这张连接图，并不是 HAL 自身的实现。

原生公共接口是 [hal.h](../../hal/hal.h)，[hal_priv.h](../../hal/hal_priv.h) 属于内部实现。既有原生工具和运行时代码有受限定的内部访问权限，不代表应用层可以把私有结构当作 API。模块规则见 [hal/AGENTS.md](../../hal/AGENTS.md)。
