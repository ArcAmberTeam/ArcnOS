# Mesa HostMot2 驱动结构

[English](hostmot2.md)

[HAL 驱动](drivers.zh.md) · [源码目录](../../hal/drivers/mesa-hostmot2/)

HostMot2 将通用 FPGA 功能层与设备传输层分开。软件识别固件提供的功能模块，再暴露对应 HAL 能力；源码列表不能说明某张实际控制卡启用了哪些模块。

| 层次 | 主要入口 | 作用 |
| --- | --- | --- |
| 核心 | [hostmot2.c](../../hal/drivers/mesa-hostmot2/hostmot2.c)、[hostmot2.h](../../hal/drivers/mesa-hostmot2/hostmot2.h) | 注册、模块识别及公共协调 |
| 底层契约 | [hostmot2-lowlevel.h](../../hal/drivers/mesa-hostmot2/hostmot2-lowlevel.h) | 面向传输层的读写和设备接口 |
| 传输实现 | `hm2_pci.c`、`hm2_eth.c`、`hm2_7i43.c`、`hm2_7i90.c`、`hm2_spi.c`、`hm2_rpspi.c`、`hm2_spix.c` | 设备或总线专用通信 |
| 运动相关模块 | `stepgen.c`、`encoder.c`、`pwmgen.c`、`abs_encoder.c`、`resolver.c` | FPGA 功能的 HAL 适配 |
| I/O 与串行模块 | `ioport.c`、`pins.c`、`sserial.c`、`uart.c`、`pktuart.c`、`bspi.c` | GPIO、引脚分配及串行能力 |
| 传输与监控 | `tram.c`、`watchdog.c`、`dpll.c` | 寄存器传输分组、看门狗及时序支持 |

例如，`hm2_eth.c` 负责传输，`stepgen.c` 负责对外暴露步进生成功能。这样每种传输驱动无需重新实现所有 FPGA 功能。

## 文档与生成器资源

[doc](../../hal/drivers/mesa-hostmot2/doc/) 保存设计说明和寄存器映射资料，[doc/encoder](../../hal/drivers/mesa-hostmot2/doc/encoder/) 保存编码器说明页面与图示。

[modbus](../../hal/drivers/mesa-hostmot2/modbus/) 包含 `modcompile.py`、`mesa_modbus.c.tmpl` 模板及 `.mod` 设备描述，提供基于生成器的 HostMot2 Modbus 路径，与独立用户态 [mb2hal](modbus-vfd.zh.md) 桥接不同。

[firmware](../../hal/drivers/mesa-hostmot2/firmware/) 保存历史 7i43 CPLD 资源，见[固件资源](firmware.zh.md)。这些资源的存在或驱动构建成功，都不能证明已安装设备的固件版本、引脚映射、时序和电气兼容性。
