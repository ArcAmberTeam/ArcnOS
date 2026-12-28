# 驱动所属的固件资源

[English](firmware.md)

[HAL 驱动](drivers.zh.md)

这些目录保存保留驱动对应的 HDL、约束、工程元数据或二进制资源。本文用于定位源码，不提供烧录步骤。

| 目录 | 内容与作用 |
| --- | --- |
| [mesa-hostmot2/firmware](../../hal/drivers/mesa-hostmot2/firmware/) | 历史 HostMot2 相关固件资源的容器目录 |
| [firmware/7i43](../../hal/drivers/mesa-hostmot2/firmware/7i43/) | 7i43 资源分组 |
| [7i43/CPLD](../../hal/drivers/mesa-hostmot2/firmware/7i43/CPLD/) | `I43CPLD2.JED`、`I43CPLD4.JED` 编程数据资源 |
| [CPLD/SOURCE](../../hal/drivers/mesa-hostmot2/firmware/7i43/CPLD/SOURCE/) | `I43CPLD.VHD` 逻辑、`I43CPLD.UCF` 约束及 `7I43.ISE` 工程元数据 |
| [pluto_servo_firmware](../../hal/drivers/pluto_servo_firmware/) | `servo.v`、`quad.v`、`wdt.v`、Quartus 工程/分配文件、引脚/寄存器说明及 `.rbf` 资源 |
| [pluto_step_firmware](../../hal/drivers/pluto_step_firmware/) | `main.v`、`stepgen.v`、`test_stepgen.v`、Quartus 工程、寄存器说明及 `.rbf` 资源 |

HDL 描述逻辑，约束描述实现限制，工程文件选择工具输入和设置。仅凭二进制文件名不能判断它适用于另一块板或另一个版本。

软件 HAL 引脚名、FPGA 物理引脚和板卡连接器位置是不同映射。HostMot2 适配固件暴露的接口，物理兼容性需要单独的板卡/固件依据。这里的历史资源不能与产品独立管理的 Mesa Release 固件载荷互换。
