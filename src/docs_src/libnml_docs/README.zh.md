# 原生消息与基础支持库

[English](README.md)

[源码总览](../README.zh.md) · [源码目录](../../libnml/)

`libnml/` 同时包含原生通信基础设施和公共支持库，并非所有内容都是消息传输实现。

| 目录 | 职责 | 详解 |
| --- | --- | --- |
| [nml](../../libnml/nml/) | Neutral Message Language 通道与消息类 | [消息通信](messaging.zh.md) |
| [cms](../../libnml/cms/) | Communication Management System、配置、编码及服务端 | [消息通信](messaging.zh.md) |
| [buffer](../../libnml/buffer/) | 本地、共享内存和 TCP 缓冲实现 | [消息通信](messaging.zh.md) |
| [os_intf](../../libnml/os_intf/) | 共享内存、信号量及时间功能的操作系统封装 | [消息通信](messaging.zh.md) |
| [rcs](../../libnml/rcs/) | 公共 RCS 声明、诊断和退出支持 | [消息通信](messaging.zh.md) |
| [inifile](../../libnml/inifile/) | 通用 INI 解析 | [配置与数学](support.zh.md) |
| [posemath](../../libnml/posemath/) | 位姿、旋转、向量及几何运算 | [配置与数学](support.zh.md) |
| [linklist](../../libnml/linklist/) | 原生库使用的链表支持 | [配置与数学](support.zh.md) |

LinuxCNC 专用消息定义位于 [emc/nml_intf](../emc_docs/interfaces.zh.md)，本目录提供其下方的通用机制。原生通道配置与产品服务的 Unix socket 协议是分开的。

实际库组成应查看 [Submakefile](../../libnml/Submakefile) 及各子目录构建片段。目录名表示源码归属，不一定与共享库一一对应。
