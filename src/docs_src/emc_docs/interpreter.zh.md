# G-code 解释器及相关工具

[English](interpreter.md)

[EMC 总览](README.zh.md)

## rs274ngc

[rs274ngc](../../emc/rs274ngc/) 将 G/M-code 的语义转换为规范动作，管理模态状态、参数、坐标系、补偿及程序控制流程。

| 源码 | 职责 |
| --- | --- |
| [interp_base.hh](../../emc/rs274ngc/interp_base.hh)、[rs274ngc_interp.hh](../../emc/rs274ngc/rs274ngc_interp.hh) | 解释器接口与实现声明 |
| [interp_read.cc](../../emc/rs274ngc/interp_read.cc)、[interp_check.cc](../../emc/rs274ngc/interp_check.cc) | 读取字与表达式，检查程序块 |
| [interp_execute.cc](../../emc/rs274ngc/interp_execute.cc)、[interp_convert.cc](../../emc/rs274ngc/interp_convert.cc) | 分派及转换解释后的操作 |
| [interp_arc.cc](../../emc/rs274ngc/interp_arc.cc)、[interp_cycles.cc](../../emc/rs274ngc/interp_cycles.cc)、[interp_g7x.cc](../../emc/rs274ngc/interp_g7x.cc) | 圆弧、固定循环及车削循环语义 |
| [interp_o_word.cc](../../emc/rs274ngc/interp_o_word.cc)、[interp_namedparams.cc](../../emc/rs274ngc/interp_namedparams.cc) | 程序流程控制与命名参数 |
| [interp_remap.cc](../../emc/rs274ngc/interp_remap.cc)、[interp_python.cc](../../emc/rs274ngc/interp_python.cc) | 指令重映射与 Python 协作 |
| [gcodemodule.cc](../../emc/rs274ngc/gcodemodule.cc) | 用于解释回调的 Python `gcode` 集成 |
| [interpmodule.cc](../../emc/rs274ngc/interpmodule.cc)、[canonmodule.cc](../../emc/rs274ngc/canonmodule.cc) | 面向 Python 的解释器和规范动作集成 |

输出契约由 [canon.hh](../../emc/nml_intf/canon.hh) 定义。实际执行时由 Task 提供规范动作行为；预览可以由另一个接收方收集几何数据。因此，解释程序本身不等于输出电机动作，随时间推进的轨迹生成仍归 [tp](motion.zh.md) 负责。

## 相关目录

| 目录 | 承载内容 |
| --- | --- |
| [pythonplugin](../../emc/pythonplugin/) | `python_plugin.hh/.cc`：Task 与解释器共用的嵌入式 Python 初始化和插件支持；`testpp.cc` 是诊断客户端 |
| [canterp](../../emc/canterp/) | `canterp.cc`：读取打印形式规范动作命令的 `InterpBase` 实现；构建片段生成 `canterp.so` |
| [sai](../../emc/sai/) | `driver.cc`、`saicanon.cc`、`dummyemcstat.cc`：独立 `rs274` 解释器及其规范动作接收方和状态支持 |

语言语义看 `rs274ngc/`；解释输出怎样参与执行看 `task/emccanon.cc`；独立程序入口看 `sai/`。这些入口共享底层库，独立目录不代表没有依赖关系。
