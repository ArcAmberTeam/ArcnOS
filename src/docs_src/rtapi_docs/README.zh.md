# RTAPI 运行环境抽象

[English](README.md)

[源码总览](../README.zh.md) · [源码目录](../../rtapi/)

RTAPI 为 HAL 和原生实时模块提供底层运行能力，ULAPI 在支持的环境中提供对应用户态访问。后端是否可用取决于构建和运行环境；存在多种实现不代表它们同时运行。

## 接口

| 入口 | 职责 |
| --- | --- |
| [rtapi.h](../../rtapi/rtapi.h) | 模块生命周期、日志、时间、任务、优先级及共享内存接口 |
| [rtapi_app.h](../../rtapi/rtapi_app.h) | 模块进入/退出与程序集成 |
| [rtapi_mutex.h](../../rtapi/rtapi_mutex.h)、[rtapi_atomic.h](../../rtapi/rtapi_atomic.h) | 同步原语 |
| [rtapi_io.h](../../rtapi/rtapi_io.h)、[rtapi_pci.h](../../rtapi/rtapi_pci.h)、[rtapi_parport.h](../../rtapi/rtapi_parport.h) | 设备访问抽象 |
| [rtapi_math.h](../../rtapi/rtapi_math.h) 及其他 `rtapi_*.h` | 适配运行环境的数学、类型、字符串和平台支持 |

代表 API 包括 `rtapi_init/exit`、`rtapi_task_new/start/delete`、`rtapi_clock_set_period`、`rtapi_shmem_new/getptr/delete`。调用上下文与后端限制见头文件说明，不能把它们当成普通 Python 线程操作的替代品。

## 实现

[uspace_rtapi_app.cc](../../rtapi/uspace_rtapi_app.cc) 实现用户态实时模块宿主及运行支持，[uspace_ulapi.c](../../rtapi/uspace_ulapi.c) 提供用户态访问。`rtai_rtapi.c`、`rtai_ulapi.c`、`uspace_rtai.cc`、`uspace_xenomai.cc` 包含其他后端支持。

构建集成见 [Submakefile](../../rtapi/Submakefile) 与 [meson.build](../../rtapi/meson.build)。历史示例集中在 [examples](../../rtapi/examples/)，各目录用途及兼容性边界见[示例说明](examples.zh.md)。

RTAPI 提供调度与内存机制，不负责解释 G-code、选择机器几何模型或定义应用控制权。
