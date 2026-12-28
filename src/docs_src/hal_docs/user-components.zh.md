# 用户态 HAL 组件与程序

[English](user-components.md)

[HAL 总览](README.zh.md) · [源码目录](../../hal/user_comps/)

用户态组件作为普通进程运行，同时暴露 HAL 接口。它们可以执行串口/USB 事务、界面操作及其他不适合放进伺服回调的工作，其更新频率和故障行为与实时周期函数不同。

## 根层文件

| 范围 | 代表入口 |
| --- | --- |
| 输入设备 | `hal_input.py`、`shuttle.c`、`xhc-hb04.cc`、`sendkeys.c` |
| VFD/设备协议 | `gs2_vfd.c`、`hy_gt_vfd.c`、`mitsub_vfd.py`、`svd-ps_vfd.c`、`pmx485.py` |
| 面板 | `gladevcp.py`、`pyvcp.py` |
| 数据与辅助功能 | `mqtt-publisher.py`、`thermistor.comp`、`z_level_compensation.py` |
| 特定模型工具 | `scorbot-er-3.py`、`sim-torch.py` |

这些文件按能力组织，不按语言拆分。[Submakefile](../../hal/user_comps/Submakefile) 定义其原生构建和安装集成。

## 子目录

| 目录 | 职责 | 详解 |
| --- | --- | --- |
| [mb2hal](../../hal/user_comps/mb2hal/) | 可配置的 Modbus 到 HAL 桥接 | [Modbus 与 VFD](modbus-vfd.zh.md) |
| [huanyang-vfd](../../hal/user_comps/huanyang-vfd/) | Huanyang 变频器驱动、协议支持及配置示例 | [Modbus 与 VFD](modbus-vfd.zh.md) |
| [pi500_vfd](../../hal/user_comps/pi500_vfd/) | PI500 变频器组件 | [Modbus 与 VFD](modbus-vfd.zh.md) |
| [vfdb_vfd](../../hal/user_comps/vfdb_vfd/) | VFDB 变频器驱动 | [Modbus 与 VFD](modbus-vfd.zh.md) |
| [vfs11_vfd](../../hal/user_comps/vfs11_vfd/) | VFS11 变频器驱动及连接、配置示例 | [Modbus 与 VFD](modbus-vfd.zh.md) |
| [wj200_vfd](../../hal/user_comps/wj200_vfd/) | WJ200 变频器组件 | [Modbus 与 VFD](modbus-vfd.zh.md) |
| [xhc-whb04b-6](../../hal/user_comps/xhc-whb04b-6/) | USB 手轮解码、显示及 HAL 适配 | [手轮](pendant.zh.md) |
| [vismach](../../hal/user_comps/vismach/) | 机械几何可视化脚本，例如 `puma560gui.py`、`hexagui.py`、`xyzac-trt-gui.py` | 阅读所选模型脚本 |

Vismach 使用 HAL 相关数据展示机构，其模型不是控制侧的运动学实现，也不能证明真实机器几何关系正确。手轮输入同样需要明确配置才能进入控制链路。

公共边界仍是既有 HAL 接口与安装后的 CLI，详见 [AGENTS.md](../../hal/user_comps/AGENTS.md)。
