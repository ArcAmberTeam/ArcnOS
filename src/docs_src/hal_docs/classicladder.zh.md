# ClassicLadder 逻辑与工具

[English](classicladder.md)

[HAL 总览](README.zh.md) · [源码目录](../../hal/classicladder/)

ClassicLadder 提供梯形图逻辑求值及配套编辑、监控。目录同时包含计算、工程表示、界面和通信，并非只有图形编辑器。

| 源码组 | 用途 |
| --- | --- |
| `calc.c`、`arithm_eval.c`、`calc_sequential.c` | 梯形图、算术及顺序逻辑求值 |
| `arrays.c`、`vars_access.c`、`vars_names.c`、`symbols.c` | 程序数据、变量与符号 |
| `files.c`、`files_project.c`、`files_sequential.c` | 工程保存与读取 |
| `classicladder.c`、`emc_mods.c` | 程序及 HAL 集成 |
| `classicladder_gtk.c`、`edit*.c`、`drawing*.c`、`manager*.c` | GTK 编辑、绘图及管理 |
| `protocol_modbus_master.c`、`protocol_modbus_slave.c`、`serial_linux.c`、`socket*.c` | Modbus 和串口/socket 支持 |

[projects_examples](../../hal/classicladder/projects_examples/) 保存 `.clp` 示例工程，展示程序段、顺序逻辑、索引变量、子程序及 Modbus 使用方式。

[Submakefile](../../hal/classicladder/Submakefile) 按条件构建 GTK2 程序。HAL 侧实时组件还通过 [classicladder/module_hal.c](../../hal/classicladder/module_hal.c) 纳入整体原生构建。界面是否可用与计算如何执行是不同问题。

ClassicLadder 是通过 HAL 实现辅助逻辑的一种方式，不替代 G-code 解释器或协调运动规划器。
