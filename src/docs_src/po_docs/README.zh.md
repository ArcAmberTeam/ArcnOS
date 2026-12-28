# 原生程序翻译目录

[English](README.md)

[源码总览](../README.zh.md) · [源码目录](../../po/)

`po/` 保存原生 LinuxCNC 程序使用的 gettext 翻译输入，不负责产品桌面的界面实现。

| 入口 | 用途 |
| --- | --- |
| [linuxcnc.pot](../../po/linuxcnc.pot) | 基础消息模板 |
| 各语言 `.po` 文件 | 原生消息译文 |
| [gmoccapy](../../po/gmoccapy/) | Gmoccapy 专用 `gmoccapy.pot` 和语言目录 |
| [Submakefile](../../po/Submakefile) | 提取、合并、编译及安装规则 |
| [fixpaths.py](../../po/fixpaths.py) | 消息提取时的源码路径处理 |
| [git-merge-po](../../po/git-merge-po) | 翻译文件合并辅助工具 |

概念流程为：源码消息 -> `.pot` 模板 -> 各语言 `.po` -> 编译后的 `.mo` 消息目录。构建规则将消息目录安装到各语言的 `LC_MESSAGES` 路径，也包含 Tcl 消息目录处理。

Gmoccapy 消息来自 [emc/usr_intf/gmoccapy](../../emc/usr_intf/gmoccapy/) 的 Python 与 Glade 源码。通用原生消息来自多个源码模块，消息目录归这里管理，不代表相应实现也位于 `po/`。

翻译源数据与编译后的消息目录是不同产物。提取、合并规则可能修改很多文件，本文档不会执行它们。新增的双语源码说明放在 `src/docs_src/`，不进入 gettext 消息目录。
