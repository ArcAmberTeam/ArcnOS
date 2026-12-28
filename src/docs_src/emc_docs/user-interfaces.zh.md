# 原生界面与配置工具

[English](user-interfaces.md)

[EMC 总览](README.zh.md) · [源码目录](../../emc/usr_intf/)

`usr_intf/` 包含多套原生前端及支持工具，与产品 Vue/Electron 桌面分开。

## 界面目录

| 目录 | 内容与入口 |
| --- | --- |
| [gmoccapy](../../emc/usr_intf/gmoccapy/) | GTK 机床界面；`gmoccapy.py`、Glade 布局、对话框、偏好设置与通知 |
| [gscreen](../../emc/usr_intf/gscreen/) | GTK 界面框架；`gscreen.py`、布局、MDI 和机器接口适配 |
| [touchy](../../emc/usr_intf/touchy/) | 面向触摸操作的 GTK 界面；`touchy.py`、`emc_interface.py`、`hal_interface.py` |
| [gremlin](../../emc/usr_intf/gremlin/) | GTK 刀路预览组件及运行入口 `gremlin.py`、`gremlin-run` |
| [mdro](../../emc/usr_intf/mdro/) | 手动数显；`mdro.py` 读取 HAL 位置引脚和原生状态 |
| [pyui](../../emc/usr_intf/pyui/) | 面板 UI 支持、命令、组件、配置规格及校验 |
| [python-interface](../../emc/usr_intf/python-interface/) | 编译型 `linuxcnc` 扩展，见[原生接口](interfaces.zh.md) |
| [python-tools](../../emc/usr_intf/python-tools/) | 独立工具，包括 MDI、INI 检查、示教、手动换刀对话框及图像转 G-code |
| [tk-support](../../emc/usr_intf/tk-support/) | `togl.c` 和 `_toglmodule.c` 提供的 Togl/Tk OpenGL 支持 |

## 配置向导

[pncconf](../../emc/usr_intf/pncconf/) 负责图形化机床配置流程。`pncconf.py` 是主程序，`pages.py` 处理页面，`data.py` 保存配置数据，`private_data.py` 提供内部定义。

[build_HAL.py](../../emc/usr_intf/pncconf/build_HAL.py) 根据收集的数据写 HAL 配置，[build_INI.py](../../emc/usr_intf/pncconf/build_INI.py) 写 INI 配置。它们不是 HAL 核心库，也不是实时运动控制器。[pncconf-help](../../emc/usr_intf/pncconf/pncconf-help/) 存放帮助文本和插图。

[stepconf](../../emc/usr_intf/stepconf/) 是面向步进系统的配置向导。`stepconf.py`、`pages.py`、Glade 页面、`build_HAL.py`、`build_INI.py` 构成界面和生成链路；`import_mach.py` 提供导入支持。生成的配置仍需按实际机器核对。

## usr_intf 根层文件

[halui.cc](../../emc/usr_intf/halui.cc) 将 HAL 侧控制映射为 LinuxCNC 命令。[emcsh.cc](../../emc/usr_intf/emcsh.cc) 和 [shcom.cc](../../emc/usr_intf/shcom.cc) 支持原生 shell/Tcl 访问。[emcrsh.cc](../../emc/usr_intf/emcrsh.cc)、[emclcd.cc](../../emc/usr_intf/emclcd.cc)、[emcsched.cc](../../emc/usr_intf/emcsched.cc)、[schedrmt.cc](../../emc/usr_intf/schedrmt.cc) 分别承载保留的远程 shell、LCD 和调度工具。

这些工具的存在不表示产品界面可以绕过 Controller。构建可用性由 [Submakefile](../../emc/usr_intf/Submakefile) 及子目录构建片段确定。
