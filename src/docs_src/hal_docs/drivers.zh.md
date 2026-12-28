# 原生 HAL 设备驱动

[English](drivers.md)

[HAL 总览](README.zh.md) · [源码目录](../../hal/drivers/)

驱动将设备专用访问转换为 HAL 引脚、参数及周期函数，寄存器和传输细节保留在驱动内部。

## 根层源码

| 源码组 | 职责 |
| --- | --- |
| [hal_parport.c](../../hal/drivers/hal_parport.c) | 并口 HAL 访问 |
| [hal_gpio.c](../../hal/drivers/hal_gpio.c) | GPIO 支持 |
| [hal_pi_gpio.c](../../hal/drivers/hal_pi_gpio.c)、[hal_bb_gpio.c](../../hal/drivers/hal_bb_gpio.c) | 平台专用 GPIO 实现 |
| [hal_ppmc.c](../../hal/drivers/hal_ppmc.c) | PPMC 系列设备接口 |
| [hal_motenc.c](../../hal/drivers/hal_motenc.c)、[hal_stg.c](../../hal/drivers/hal_stg.c)、[hal_vti.c](../../hal/drivers/hal_vti.c) | 保留的各设备系列实现 |
| [hal_gm.c](../../hal/drivers/hal_gm.c) | General Mechatronics 设备支持 |
| [hal_skeleton.c](../../hal/drivers/hal_skeleton.c) | 驱动实现示例 |

## 子目录

| 目录 | 内容 |
| --- | --- |
| [mesa-hostmot2](../../hal/drivers/mesa-hostmot2/) | HostMot2 传输层、固件功能模块适配、文档及生成器资源，见 [HostMot2](hostmot2.zh.md) |
| [pluto_servo_firmware](../../hal/drivers/pluto_servo_firmware/) | Pluto 伺服 HDL、工程/引脚设置、寄存器说明及二进制资源 |
| [pluto_step_firmware](../../hal/drivers/pluto_step_firmware/) | Pluto 步进 HDL、工程设置、寄存器说明、测试平台源码及二进制资源 |

两套 Pluto 资源见[固件资源](firmware.zh.md)。串口或 USB 用户态设备适配归 [user_comps](user-components.zh.md)，不能仅因“访问硬件”就全部放进此目录。

[Submakefile](../../hal/drivers/Submakefile) 与运行环境/平台条件决定实际构建内容。CPU 架构、总线传输和实时后端是不同层次。公共集成边界仍是 [AGENTS.md](../../hal/drivers/AGENTS.md) 定义的 HAL/RTAPI，产品代码不应访问设备私有头文件。
