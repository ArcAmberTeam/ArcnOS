# Modbus bridges and VFD adapters

[中文版](modbus-vfd.zh.md)

[User-space components](user-components.md)

## mb2hal

[mb2hal](../../hal/user_comps/mb2hal/) maps configured Modbus transactions to HAL values. Its structures distinguish RTU and TCP links and define transaction configuration, timing, values, and error accounting.

| Source | Role |
| --- | --- |
| [mb2hal.c](../../hal/user_comps/mb2hal/mb2hal.c) | Process entry and coordination |
| [mb2hal.h](../../hal/user_comps/mb2hal/mb2hal.h) | Link, transaction, and shared data definitions |
| [mb2hal_init.c](../../hal/user_comps/mb2hal/mb2hal_init.c) | Initialization and configuration |
| [mb2hal_hal.c](../../hal/user_comps/mb2hal/mb2hal_hal.c) | HAL interface creation/adaptation |
| [mb2hal_modbus.c](../../hal/user_comps/mb2hal/mb2hal_modbus.c) | Modbus transaction processing |
| [mb2hal_HOWTO.ini](../../hal/user_comps/mb2hal/mb2hal_HOWTO.ini) | Annotated configuration reference |

[examples](../../hal/user_comps/mb2hal/examples/) contains an example INI. Its [mb2hal_example_01_arduino](../../hal/user_comps/mb2hal/examples/mb2hal_example_01_arduino/) child contains the peer sketch, and [Modbusino](../../hal/user_comps/mb2hal/examples/mb2hal_example_01_arduino/Modbusino/) contains that example's supporting library. [tests](../../hal/user_comps/mb2hal/tests/) holds INI test configurations, not an application Python test suite.

## Device-specific VFD capabilities

| Directory | Entry and resources |
| --- | --- |
| [huanyang-vfd](../../hal/user_comps/huanyang-vfd/) | `hy_vfd.c` driver and `hy_comm.c/.h` protocol implementation |
| [huanyang-vfd/config-files](../../hal/user_comps/huanyang-vfd/config-files/) | HAL and panel XML examples |
| [pi500_vfd](../../hal/user_comps/pi500_vfd/) | `pi500_vfd.comp`, processed into C by its build rules |
| [vfdb_vfd](../../hal/user_comps/vfdb_vfd/) | `vfdb_vfd.c` and build fragment |
| [vfs11_vfd](../../hal/user_comps/vfs11_vfd/) | `vfs11_vfd.c`, serial/TCP INI examples, HAL example, and parameter-dump resource |
| [wj200_vfd](../../hal/user_comps/wj200_vfd/) | `wj200_vfd.comp`, processed into C by its build rules |

A generic bridge maps registers; a device-specific driver interprets a particular device protocol and semantics. Register addresses, scales, status meanings, and enabled dependencies must come from the selected implementation and device configuration. Example files are not verified settings for the user's installed machine.
