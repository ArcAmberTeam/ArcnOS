# 原生内核模块辅助程序

[English](README.md)

[源码总览](../README.zh.md) · [源码目录](../../module_helper/)

`module_helper/` 保存受限制的内核模块加载/卸载辅助程序，为需要内核模块的 LinuxCNC 后端提供运行集成，与产品应用更新功能分开。

| 文件 | 作用 |
| --- | --- |
| [module_helper.c](../../module_helper/module_helper.c) | 参数校验、允许的模块/路径检查及模块操作分派 |
| [Submakefile](../../module_helper/Submakefile) | 按条件构建 `linuxcnc_module_helper` |
| [tests](../../module_helper/tests) | 历史 shell 检查，覆盖接受/拒绝的参数；这是文件，不是子目录 |

实现显式检查模块名、路径和扩展名，包含配置确定的模块位置。原生安装规则在适用时进行特权安装；实际安装权限与选择的运行后端需要另行核实，不能仅凭源码推断。

`Submakefile` 将目标纳入 [src/Makefile](../../Makefile)，不负责独立构建。历史 `tests` 文件不是当前验收结果，按仓库规则不能在本机运行。

该辅助程序不是通用 shell、部署服务，也不是允许应用任意加载内核模块的入口。RTAPI 后端选择和模块加载属于原生运行环境职责。
