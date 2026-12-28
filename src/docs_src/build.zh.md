# 构建和源码约定

[English](build.md)

[源码总览](README.zh.md)

## src 根目录中的文件

| 入口 | 用途 |
| --- | --- |
| [Makefile](../Makefile) | 原生构建总入口，负责纳入模块、链接、安装及生成文件规则 |
| [configure.ac](../configure.ac) | Autoconf 功能、依赖及平台检测 |
| [autogen.sh](../autogen.sh) | Autotools 准备入口 |
| [Makefile.inc.in](../Makefile.inc.in) | 配置后的构建变量模板 |
| [Makefile.modinc.in](../Makefile.modinc.in) | 外部模块使用的构建变量模板 |
| [Submakefile.skel](../Submakefile.skel) | 原生模块构建片段的示例结构 |
| [meson.build](../meson.build) | 源码根目录对仓库 Meson 构建图的贡献 |
| [CodingStyle](../CodingStyle) | 原生代码风格约定 |
| [doxconfig](../doxconfig) | Doxygen 配置 |
| [modsilent.py](../modsilent.py)、[move-if-change](../move-if-change) | 构建输出处理及按内容变化替换文件的辅助工具 |

模块内的 `Submakefile` 向上层构建提供源码列表、编译参数、依赖和目标，通常不能单独作为构建入口。哪些可选目标启用，应查看所选构建图；存在某个目录不代表其中所有内容都会编译。

## 源码与生成产物

C/C++ 头文件定义原生接口。Python 文件可能是命令行工具、图形界面，也可能是生成器。HAL 的 `.comp` 文件描述组件接口和实现，由 [halcompile](hal_docs/tools.zh.md) 处理。HDL 与固件资源保留在所属驱动目录中，不是原生 C/C++ 库。

原生 Make 通常把产物放在仓库的 `bin/`、`lib/`、`include/`、`rtlib/` 等同级目录，中间文件放在 `src/objects/`。这些位置与本文档目录不同。根 [CMakeLists.txt](../../CMakeLists.txt) 负责产品应用构建，并不替代原生源码构建入口。

## 验证边界

遵守 [AGENT.md](../../AGENT.md)：构建和源码测试只在 GitHub 托管 CI 中执行。阅读本文档时，不在本机或目标机执行构建、源码测试或实时示例。文档可以静态检查链接、目录覆盖和空白格式。

原生 CI 入口为 [.github/ci/native-check.sh](../../.github/ci/native-check.sh)，按 HAL、运动、驱动、任务、解释器及 Python 扩展划分检查范围。构建与导入检查只能验证软件属性，不能证明目标机时序、设备行为或运动验收已经通过。
