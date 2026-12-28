# HAL 命令、观测与生成工具

[English](tools.md)

[HAL 总览](README.zh.md) · [源码目录](../../hal/utils/)

| 工具或功能组 | 源码入口 | 职责 |
| --- | --- | --- |
| `halcmd` | `halcmd_main.c`、`halcmd.c`、`halcmd_commands.cc` | 解析和执行 HAL 配置、观测命令 |
| 补全 | `halcmd_completion.c` | 命令行补全 |
| Tcl 绑定 | `halsh.c` | 在 Tcl 中复用 HAL 命令能力 |
| `halrmt` | `halrmt.c` | 保留的远程 HAL 命令接口 |
| `halmeter` | `meter.c` | 显示选定 HAL 数值 |
| `halscope` | `scope.c`、`scope_disp.c`、`scope_horiz.c`、`scope_vert.c`、`scope_trig.c`、`scope_files.c` | 采样显示、坐标轴、触发及采样文件 |
| 示波采样 | `scope_rt.c` | 为用户态示波界面提供实时采样 |
| `halcompile` | [halcompile.g](../../hal/utils/halcompile.g) | 解析组件声明，生成组件代码和文档 |
| 设备访问辅助工具 | `pci_read.c`、`pci_write.c`、`upci.c`、`elbpcom.py`、`bitfile.c` | 专用底层设备或 bitfile 工具 |

[Submakefile](../../hal/utils/Submakefile) 定义程序目标、可选图形依赖及生成工具的安装，同时安装源码归 [mesa-hostmot2](hostmot2.zh.md) 所有的生成器资源。

观测和配置的影响不同：读取信号与加载组件、修改参数、连接引脚不是一类操作，`halcmd` 同时具备这两类能力。本文说明源码归属，不授权修改运行中机器的配置。

`halcompile` 将组件 `.comp` 文件处理为生成源码；其引脚/参数声明和函数体才是应维护的原始内容。生成和编译仍遵守仓库仅在 CI 构建的规则。
