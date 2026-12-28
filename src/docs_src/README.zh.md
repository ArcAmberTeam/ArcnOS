# 原生源码导读

[English](README.md)

本目录说明 [src](../) 下各目录的职责、源码入口及相互关系。先从模块表选择阅读方向，再进入详解；[完整目录索引](directory-index.zh.md) 覆盖下层源码和资源目录。

## 模块地图

| 源码目录 | 承载内容 | 详细说明 |
| --- | --- | --- |
| [emc](../emc/) | 任务执行、G-code 解释、轨迹规划、运动控制、运动学和原生接口 | [EMC](emc_docs/README.zh.md) |
| [hal](../hal/) | 硬件抽象库、控制组件、设备驱动和观测工具 | [HAL](hal_docs/README.zh.md) |
| [libnml](../libnml/) | 原生消息通信、INI 解析、位姿数学及操作系统支持 | [基础库](libnml_docs/README.zh.md) |
| [rtapi](../rtapi/) | 实时模块运行环境抽象及用户态访问支持 | [RTAPI](rtapi_docs/README.zh.md) |
| [m4](../m4/) | Autoconf 编译器与依赖检测宏 | [构建宏](m4_docs/README.zh.md) |
| [module_helper](../module_helper/) | 受限制的原生内核模块加载辅助程序 | [模块辅助程序](module_helper_docs/README.zh.md) |
| [po](../po/) | 原生程序的翻译消息目录 | [翻译](po_docs/README.zh.md) |
| [tests](../tests/) | 历史内核数学符号诊断源码 | [源码诊断](tests_docs/README.zh.md) |
| [docs_src](./) | 本套中英文源码导航文档 | [目录索引](directory-index.zh.md) |

## 模块怎样配合

```text
应用控制服务 -> linuxcnc Python 扩展 -> NML -> Task
Task -> G-code 解释器 -> 规范动作 -> Task 执行队列
Task -> 运动共享内存接口 -> 实时 Motion
Motion -> 轨迹规划 + 运动学 -> HAL 引脚与函数
HAL 组件和驱动 <-> 设备命令与反馈
RTAPI 为 HAL 和实时模块提供运行环境能力。
```

这是职责关系图，不表示每条命令都经过每个环节。手动点动、辅助 I/O 和程序预览各有自己的路径，详见[执行链路](emc_docs/execution.zh.md)。

产品界面和控制服务归 [app](../../app/) 所有；这里的原生代码继续承担解释和实时控制。NML 通道与 Task 到 Motion 的共享内存是不同通信机制，应用层 Unix socket 又是另一套接口。

## 阅读与验证

[构建和源码约定](build.zh.md) 解释 Makefile、生成文件及验证边界。源码链接用于定位实现，不能证明相应功能已经安装或正在机器上运行；实际启用的模块和设备由机器配置决定。

英文页使用 `.md`，中文页使用 `.zh.md`，两版保持相同基本文件名及源码引用。项目整体架构与权限仍由 [AGENT.md](../../AGENT.md) 定义。
