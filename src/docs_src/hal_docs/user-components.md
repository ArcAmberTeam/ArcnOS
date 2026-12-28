# User-space HAL components and applications

[中文版](user-components.zh.md)

[HAL overview](README.md) · [Source](../../hal/user_comps/)

User-space components expose HAL interfaces while running ordinary processes. They can perform serial/USB transactions, UI operations, and other work unsuitable for a servo callback. Their update rates and failure behavior differ from periodic real-time functions.

## Direct files

| Area | Representative entries |
| --- | --- |
| Input devices | `hal_input.py`, `shuttle.c`, `xhc-hb04.cc`, `sendkeys.c` |
| VFD/device protocols | `gs2_vfd.c`, `hy_gt_vfd.c`, `mitsub_vfd.py`, `svd-ps_vfd.c`, `pmx485.py` |
| Panels | `gladevcp.py`, `pyvcp.py` |
| Data and helpers | `mqtt-publisher.py`, `thermistor.comp`, `z_level_compensation.py` |
| Model-specific tools | `scorbot-er-3.py`, `sim-torch.py` |

These files are grouped by capability rather than by language. [Submakefile](../../hal/user_comps/Submakefile) defines their native build/install integration.

## Subdirectories

| Directory | Responsibility | Details |
| --- | --- | --- |
| [mb2hal](../../hal/user_comps/mb2hal/) | Configurable Modbus-to-HAL bridge | [Modbus and VFDs](modbus-vfd.md) |
| [huanyang-vfd](../../hal/user_comps/huanyang-vfd/) | Huanyang VFD driver, protocol support, configuration examples | [Modbus and VFDs](modbus-vfd.md) |
| [pi500_vfd](../../hal/user_comps/pi500_vfd/) | PI500 VFD component | [Modbus and VFDs](modbus-vfd.md) |
| [vfdb_vfd](../../hal/user_comps/vfdb_vfd/) | VFDB VFD driver | [Modbus and VFDs](modbus-vfd.md) |
| [vfs11_vfd](../../hal/user_comps/vfs11_vfd/) | VFS11 VFD driver and connection/configuration examples | [Modbus and VFDs](modbus-vfd.md) |
| [wj200_vfd](../../hal/user_comps/wj200_vfd/) | WJ200 VFD component | [Modbus and VFDs](modbus-vfd.md) |
| [xhc-whb04b-6](../../hal/user_comps/xhc-whb04b-6/) | USB pendant decoding, display, and HAL adaptation | [Pendant](pendant.md) |
| [vismach](../../hal/user_comps/vismach/) | Machine-geometry visualization scripts such as `puma560gui.py`, `hexagui.py`, and `xyzac-trt-gui.py` | Read the selected model script |

Vismach visualizes mechanisms using HAL-related data. Its model is not the control-side kinematics implementation and is not proof of physical machine geometry. Pendant inputs likewise require explicit configuration into the control path.

Public boundaries remain existing HAL interfaces and installed CLIs, as described in [AGENTS.md](../../hal/user_comps/AGENTS.md).
