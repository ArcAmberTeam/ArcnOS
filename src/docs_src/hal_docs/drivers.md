# Native HAL device drivers

[中文版](drivers.zh.md)

[HAL overview](README.md) · [Source](../../hal/drivers/)

Drivers translate device-specific access into HAL pins, parameters, and periodic functions. Registers and transport details remain within the driver capability.

## Direct sources

| Source family | Responsibility |
| --- | --- |
| [hal_parport.c](../../hal/drivers/hal_parport.c) | Parallel-port HAL access |
| [hal_gpio.c](../../hal/drivers/hal_gpio.c) | GPIO support |
| [hal_pi_gpio.c](../../hal/drivers/hal_pi_gpio.c), [hal_bb_gpio.c](../../hal/drivers/hal_bb_gpio.c) | Platform-specific GPIO implementations |
| [hal_ppmc.c](../../hal/drivers/hal_ppmc.c) | PPMC-family device interface |
| [hal_motenc.c](../../hal/drivers/hal_motenc.c), [hal_stg.c](../../hal/drivers/hal_stg.c), [hal_vti.c](../../hal/drivers/hal_vti.c) | Retained device-family implementations |
| [hal_gm.c](../../hal/drivers/hal_gm.c) | General Mechatronics device support |
| [hal_skeleton.c](../../hal/drivers/hal_skeleton.c) | Driver implementation example |

## Child directories

| Directory | Content |
| --- | --- |
| [mesa-hostmot2](../../hal/drivers/mesa-hostmot2/) | HostMot2 transports, firmware-module adapters, documentation, and generator resources; see [HostMot2](hostmot2.md) |
| [pluto_servo_firmware](../../hal/drivers/pluto_servo_firmware/) | Pluto servo HDL, project/pin settings, register description, and binary resource |
| [pluto_step_firmware](../../hal/drivers/pluto_step_firmware/) | Pluto stepper HDL, project settings, register description, testbench source, and binary resource |

The two Pluto resource trees are explained in [firmware resources](firmware.md). Serial/USB user-space device adapters belong to [user_comps](user-components.md), not this directory merely because they also communicate with hardware.

[Submakefile](../../hal/drivers/Submakefile) and runtime/platform conditions determine what builds. CPU architecture, bus transport, and real-time backend are distinct concerns. Public integration remains HAL/RTAPI, as defined in [AGENTS.md](../../hal/drivers/AGENTS.md); product code should not access private device headers.
