# HAL 核心库与 Python 绑定

[English](core-library.md)

[HAL 总览](README.zh.md)

## 核心概念

| 对象 | 含义 |
| --- | --- |
| Component（组件） | 已注册的功能单元，拥有引脚、参数和函数 |
| Pin（引脚） | 有类型的输入、输出或双向连接端点 |
| Signal（信号） | 连接兼容引脚的共享值，受写入方和方向规则约束 |
| Parameter（参数） | 组件设置或对外暴露的值，不是信号连接端点 |
| Function（函数） | 实时组件导出的周期操作 |
| Thread（线程） | 按配置周期、有顺序地执行一组函数 |

引脚方向是相对组件而言的。反馈生产者的引脚是输出，即使它表示物理设备的输入。信号连接实现数据共享，不会自动安排组件计算的执行时间。

## 公共 API 与生命周期

[hal.h](../../hal/hal.h) 声明接口，[hal_lib.c](../../hal/hal_lib.c) 实现接口。

1. `hal_init` 注册组件。
2. `hal_malloc` 分配 HAL 共享数据。
3. `hal_pin_*_new[f]` 和 `hal_param_*_new[f]` 发布有类型的接口。
4. 实时组件可通过 `hal_export_funct` 导出函数，加入线程则另行配置。
5. `hal_ready` 标记初始化完成。
6. 退出时通过 `hal_exit` 移除该组件拥有的对象。

`hal_signal_new` 和 `hal_link` 用于创建、连接信号；`hal_create_thread` 和 `hal_add_funct_to_thread` 用于线程及函数配置。这些是原生 API 入口说明，不是在运行机器上重新接线的操作步骤。

## 运行环境与绑定

核心库依赖 [RTAPI](../rtapi_docs/README.zh.md) 提供底层运行能力。`hal_priv.h` 保存内部数据表示，`hal_parport.h` 提供并口相关支持。

[halmodule.cc](../../hal/halmodule.cc) 实现 Python `hal` 扩展，包括组件和引脚访问。Python HAL 组件仍在用户态参与，使用扩展不会把 Python 计算变成伺服线程中的实时计算。

库和绑定的构建关系见 [Submakefile](../../hal/Submakefile)。C/C++ 文件保留在一起，是因为它们共同实现 HAL 能力。
