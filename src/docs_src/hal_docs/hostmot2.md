# Mesa HostMot2 driver structure

[中文版](hostmot2.zh.md)

[HAL drivers](drivers.md) · [Source](../../hal/drivers/mesa-hostmot2/)

HostMot2 separates a generic FPGA-feature layer from device transport. The software discovers available firmware modules and exposes corresponding HAL capabilities; the source inventory does not describe which modules are active on a particular card.

| Layer | Main entries | Role |
| --- | --- | --- |
| Core | [hostmot2.c](../../hal/drivers/mesa-hostmot2/hostmot2.c), [hostmot2.h](../../hal/drivers/mesa-hostmot2/hostmot2.h) | Registration, module discovery, common orchestration |
| Low-level contract | [hostmot2-lowlevel.h](../../hal/drivers/mesa-hostmot2/hostmot2-lowlevel.h) | Transport-facing read/write and device interface |
| Transports | `hm2_pci.c`, `hm2_eth.c`, `hm2_7i43.c`, `hm2_7i90.c`, `hm2_spi.c`, `hm2_rpspi.c`, `hm2_spix.c` | Device/bus-specific communication |
| Motion-related modules | `stepgen.c`, `encoder.c`, `pwmgen.c`, `abs_encoder.c`, `resolver.c` | HAL adaptation for FPGA functions |
| I/O and serial modules | `ioport.c`, `pins.c`, `sserial.c`, `uart.c`, `pktuart.c`, `bspi.c` | GPIO, pin assignment, and serial capabilities |
| Transfer and monitoring | `tram.c`, `watchdog.c`, `dpll.c` | Register-transfer grouping, watchdog, timing support |

For example, `hm2_eth.c` carries transport responsibilities while `stepgen.c` handles the exposed step-generation capability. This division avoids duplicating every FPGA feature in every transport driver.

## Documentation and generation resources

[doc](../../hal/drivers/mesa-hostmot2/doc/) contains design notes and register-map material. [doc/encoder](../../hal/drivers/mesa-hostmot2/doc/encoder/) contains the encoder explanation page and diagrams.

[modbus](../../hal/drivers/mesa-hostmot2/modbus/) contains `modcompile.py`, the `mesa_modbus.c.tmpl` template, and `.mod` device descriptions. They describe a generator-based HostMot2 Modbus path. This differs from the standalone user-space [mb2hal](modbus-vfd.md) bridge.

[firmware](../../hal/drivers/mesa-hostmot2/firmware/) contains historical 7i43 CPLD resources; see [firmware resources](firmware.md). Neither these resources nor a successful driver build establish the firmware revision, pin mapping, timing, or electrical compatibility of an installed device.
