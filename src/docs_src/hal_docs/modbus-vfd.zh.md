# Modbus 桥接与变频器适配

[English](modbus-vfd.md)

[用户态组件](user-components.zh.md)

## mb2hal

[mb2hal](../../hal/user_comps/mb2hal/) 将配置好的 Modbus 事务映射到 HAL 数值。其结构区分 RTU 和 TCP 链路，定义事务配置、时间控制、数据值及错误计数。

| 源码 | 作用 |
| --- | --- |
| [mb2hal.c](../../hal/user_comps/mb2hal/mb2hal.c) | 进程入口及协调 |
| [mb2hal.h](../../hal/user_comps/mb2hal/mb2hal.h) | 链路、事务及共享数据定义 |
| [mb2hal_init.c](../../hal/user_comps/mb2hal/mb2hal_init.c) | 初始化与配置 |
| [mb2hal_hal.c](../../hal/user_comps/mb2hal/mb2hal_hal.c) | HAL 接口创建与适配 |
| [mb2hal_modbus.c](../../hal/user_comps/mb2hal/mb2hal_modbus.c) | Modbus 事务处理 |
| [mb2hal_HOWTO.ini](../../hal/user_comps/mb2hal/mb2hal_HOWTO.ini) | 带说明的配置参考 |

[examples](../../hal/user_comps/mb2hal/examples/) 存放示例 INI；其子目录 [mb2hal_example_01_arduino](../../hal/user_comps/mb2hal/examples/mb2hal_example_01_arduino/) 包含通信对端草图程序，[Modbusino](../../hal/user_comps/mb2hal/examples/mb2hal_example_01_arduino/Modbusino/) 保存该示例使用的支持库。[tests](../../hal/user_comps/mb2hal/tests/) 存放 INI 测试配置，并非应用层 Python 测试集。

## 专用变频器能力

| 目录 | 入口及资源 |
| --- | --- |
| [huanyang-vfd](../../hal/user_comps/huanyang-vfd/) | `hy_vfd.c` 驱动及 `hy_comm.c/.h` 协议实现 |
| [huanyang-vfd/config-files](../../hal/user_comps/huanyang-vfd/config-files/) | HAL 和面板 XML 示例 |
| [pi500_vfd](../../hal/user_comps/pi500_vfd/) | `pi500_vfd.comp`，由构建规则处理为 C |
| [vfdb_vfd](../../hal/user_comps/vfdb_vfd/) | `vfdb_vfd.c` 与构建片段 |
| [vfs11_vfd](../../hal/user_comps/vfs11_vfd/) | `vfs11_vfd.c`、串口/TCP INI 示例、HAL 示例及参数导出资源 |
| [wj200_vfd](../../hal/user_comps/wj200_vfd/) | `wj200_vfd.comp`，由构建规则处理为 C |

通用桥接映射寄存器，专用驱动则解释某种设备协议及其语义。地址、缩放、状态含义和依赖是否启用，应查看所选实现与设备配置。示例文件不是用户现场机器已经验证的配置。
