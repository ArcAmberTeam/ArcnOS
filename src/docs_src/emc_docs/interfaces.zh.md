# 原生消息与 Python 访问

[English](interfaces.md)

[EMC 总览](README.zh.md)

## nml_intf

[nml_intf](../../emc/nml_intf/) 定义 LinuxCNC 专用命令、状态对象及规范动作，底层消息机制由 [libnml](../libnml_docs/README.zh.md) 提供。

| 源码 | 契约 |
| --- | --- |
| [emc.hh](../../emc/nml_intf/emc.hh)、[emc_nml.hh](../../emc/nml_intf/emc_nml.hh) | 原生命令与状态定义 |
| [emc.cc](../../emc/nml_intf/emc.cc) | 消息格式处理 |
| [canon.hh](../../emc/nml_intf/canon.hh) | 解释器规范动作契约 |
| [interpl.hh](../../emc/nml_intf/interpl.hh)、[interpl.cc](../../emc/nml_intf/interpl.cc) | 解释器动作列表支持 |
| [emcpose.h](../../emc/nml_intf/emcpose.h)、[emcpos.h](../../emc/nml_intf/emcpos.h) | 原生位姿表示 |
| [emctool.h](../../emc/nml_intf/emctool.h) | 刀具相关定义 |

这些是原生 LinuxCNC 内部契约。应用协议增加字段，不应自动演变成新增 NML 消息或直接写共享内存。

## python-interface

[emcmodule.cc](../../emc/usr_intf/python-interface/emcmodule.cc) 实现编译型 `linuxcnc` Python 扩展。调用方使用 Python，通道和绑定由 C++ 实现。

| API | 用途 |
| --- | --- |
| `linuxcnc.command()` | 提交原生控制命令 |
| `linuxcnc.stat()` | 轮询原生状态 |
| `linuxcnc.error_channel()` | 消费原生错误及操作员消息 |
| `linuxcnc.ini()` | 读取 INI 配置值 |
| `linuxcnc.positionlogger` | 原生预览与位置记录支持 |

这个扩展与负责解释的 [gcode 扩展](interpreter.zh.md)、访问 HAL 的 [hal 扩展](../hal_docs/core-library.zh.md) 是不同能力。安装 Python 本身不会自动提供这些编译模块。

产品架构中，Controller/服务负责命令顺序和控制权。界面进程通过应用桥接与服务协议通信，不应绕开该所有者创建竞争的原生命令写入方。
