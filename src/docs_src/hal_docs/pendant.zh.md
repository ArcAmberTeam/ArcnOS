# XHC-WHB04B-6 手轮实现

[English](pendant.md)

[用户态组件](user-components.zh.md) · [源码目录](../../hal/user_comps/xhc-whb04b-6/)

该手轮能力将 USB 传输、解码后的设备状态、显示行为及 HAL 适配保留在一起。

| 文件 | 职责 |
| --- | --- |
| [main.cc](../../hal/user_comps/xhc-whb04b-6/main.cc) | 可执行程序入口 |
| [usb.cc](../../hal/user_comps/xhc-whb04b-6/usb.cc)、[usb.h](../../hal/user_comps/xhc-whb04b-6/usb.h) | USB 通信 |
| [pendant.cc](../../hal/user_comps/xhc-whb04b-6/pendant.cc)、[pendant-types.h](../../hal/user_comps/xhc-whb04b-6/pendant-types.h) | 手轮行为与设备数据类型 |
| [hal.cc](../../hal/user_comps/xhc-whb04b-6/hal.cc)、[hal.h](../../hal/user_comps/xhc-whb04b-6/hal.h) | 本设备的 HAL 适配 |
| [xhc-whb04b6.cc](../../hal/user_comps/xhc-whb04b-6/xhc-whb04b6.cc) | 设备主集成 |
| [Submakefile](../../hal/user_comps/xhc-whb04b-6/Submakefile) | 原生构建与链接目标 |

本目录的 `hal.h` 是设备适配头文件，不同于 HAL 核心公共头文件 `src/hal/hal.h`。布局图说明按键、显示和组件关系，既有 README 与示例配置说明保留接口。

输入解码与“某引脚触发什么机器动作”是不同职责。机器 HAL 配置负责把手轮输出接到允许的控制路径。旁边的 `xhc-hb04.cc` 是另一种手轮实现，不是本模块入口。
