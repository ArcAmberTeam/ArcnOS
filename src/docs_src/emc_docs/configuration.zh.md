# 原生配置与刀具数据

[English](configuration.md)

[EMC 总览](README.zh.md)

## ini

[ini](../../emc/ini/) 将机器配置应用到原生子系统。[emcIniFile.hh](../../emc/ini/emcIniFile.hh) 和 [emcIniFile.cc](../../emc/ini/emcIniFile.cc) 在基础 INI 读取器上提供专用支持。

| 文件 | 职责 |
| --- | --- |
| [initraj.cc](../../emc/ini/initraj.cc) | 轨迹级配置 |
| [iniaxis.cc](../../emc/ini/iniaxis.cc) | 轴配置 |
| [inijoint.cc](../../emc/ini/inijoint.cc) | 关节配置，包含相应运动和回零配置 |
| [inispindle.cc](../../emc/ini/inispindle.cc) | 主轴配置 |
| [inihal.cc](../../emc/ini/inihal.cc) | 面向 HAL 的 INI 配置支持 |
| [update_ini.py](../../emc/ini/update_ini.py) | 原生 INI 迁移工具 |

通用解析器位于 [libnml/inifile](../libnml_docs/support.zh.md)。读取一个值与应用该值的机床语义是不同职责。配置向导生成文件，这里的原生模块负责消费配置。

## tooldata

[tooldata](../../emc/tooldata/) 保存和交换刀具记录。[tooldata.hh](../../emc/tooldata/tooldata.hh) 提供记录查找、更新、加载、保存及数据库协作接口。

| 源码 | 作用 |
| --- | --- |
| [tooldata_common.cc](../../emc/tooldata/tooldata_common.cc) | 公共刀具表解析与管理 |
| [tooldata_mmap.cc](../../emc/tooldata/tooldata_mmap.cc) | 内存映射存储实现 |
| [tooldata_nml.cc](../../emc/tooldata/tooldata_nml.cc) | 与 NML 关联的另一种存储实现 |
| [tooldata_db.cc](../../emc/tooldata/tooldata_db.cc) | 外部刀具数据库集成 |
| [tool_mmap_read.cc](../../emc/tooldata/tool_mmap_read.cc)、[tool_watch.cc](../../emc/tooldata/tool_watch.cc) | 刀具数据观测工具 |

[Submakefile](../../emc/tooldata/Submakefile) 根据 `TOOL_NML_FLAG` 选择存储实现。它们是同一能力背后的替代实现，不是需要同时启动的两个刀具服务。物理换刀握手仍由 [iotask](execution.zh.md) 负责。
