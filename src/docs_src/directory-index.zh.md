# 完整源码目录索引

[English](directory-index.md)

[源码总览](README.zh.md)

下表路径均相对于 `src/`。每行链接到实际目录及对应功能说明，不包含生成的构建或缓存目录。文档目录自身的结构见表后说明。

| 目录 | 职责 | 详细说明 |
| --- | --- | --- |
| [emc](../emc/) | 原生数控核心及接口 | [详解](emc_docs/README.zh.md) |
| [emc/canterp](../emc/canterp/) | 打印形式的规范动作命令解释器 | [详解](emc_docs/interpreter.zh.md) |
| [emc/ini](../emc/ini/) | 向原生子系统应用机器 INI 配置 | [详解](emc_docs/configuration.zh.md) |
| [emc/iotask](../emc/iotask/) | 辅助 I/O 与换刀握手 | [详解](emc_docs/execution.zh.md) |
| [emc/kinematics](../emc/kinematics/) | 关节与轴坐标转换 | [详解](emc_docs/kinematics.zh.md) |
| [emc/motion](../emc/motion/) | 实时运动、点动与回零 | [详解](emc_docs/motion.zh.md) |
| [emc/motion-logger](../emc/motion-logger/) | 运动命令记录诊断端点 | [详解](emc_docs/motion.zh.md) |
| [emc/nml_intf](../emc/nml_intf/) | LinuxCNC 消息与规范动作契约 | [详解](emc_docs/interfaces.zh.md) |
| [emc/pythonplugin](../emc/pythonplugin/) | 嵌入式 Python 插件支持 | [详解](emc_docs/interpreter.zh.md) |
| [emc/rs274ngc](../emc/rs274ngc/) | G/M-code 语义与解释 | [详解](emc_docs/interpreter.zh.md) |
| [emc/sai](../emc/sai/) | 独立 RS274 解释器前端 | [详解](emc_docs/interpreter.zh.md) |
| [emc/task](../emc/task/) | 原生命令及执行协调 | [详解](emc_docs/execution.zh.md) |
| [emc/tooldata](../emc/tooldata/) | 刀具表存储与数据库协作 | [详解](emc_docs/configuration.zh.md) |
| [emc/tp](../emc/tp/) | 轨迹队列、时间推进与衔接 | [详解](emc_docs/motion.zh.md) |
| [emc/usr_intf](../emc/usr_intf/) | 原生绑定、界面与配置工具 | [详解](emc_docs/user-interfaces.zh.md) |
| [emc/usr_intf/gmoccapy](../emc/usr_intf/gmoccapy/) | Gmoccapy GTK 界面及支持 | [详解](emc_docs/user-interfaces.zh.md) |
| [emc/usr_intf/gremlin](../emc/usr_intf/gremlin/) | GTK 刀路预览组件 | [详解](emc_docs/user-interfaces.zh.md) |
| [emc/usr_intf/gscreen](../emc/usr_intf/gscreen/) | GTK 机床界面框架 | [详解](emc_docs/user-interfaces.zh.md) |
| [emc/usr_intf/mdro](../emc/usr_intf/mdro/) | 手动数显 | [详解](emc_docs/user-interfaces.zh.md) |
| [emc/usr_intf/pncconf](../emc/usr_intf/pncconf/) | 机床配置向导与文件生成器 | [详解](emc_docs/user-interfaces.zh.md) |
| [emc/usr_intf/pncconf/pncconf-help](../emc/usr_intf/pncconf/pncconf-help/) | 配置向导帮助文本与插图 | [详解](emc_docs/user-interfaces.zh.md) |
| [emc/usr_intf/python-interface](../emc/usr_intf/python-interface/) | 编译型 linuxcnc Python 绑定 | [详解](emc_docs/interfaces.zh.md) |
| [emc/usr_intf/python-tools](../emc/usr_intf/python-tools/) | 独立 Python 工具 | [详解](emc_docs/user-interfaces.zh.md) |
| [emc/usr_intf/pyui](../emc/usr_intf/pyui/) | 面板 UI 配置与命令 | [详解](emc_docs/user-interfaces.zh.md) |
| [emc/usr_intf/stepconf](../emc/usr_intf/stepconf/) | 面向步进系统的配置向导 | [详解](emc_docs/user-interfaces.zh.md) |
| [emc/usr_intf/tk-support](../emc/usr_intf/tk-support/) | Tk/Togl OpenGL 集成 | [详解](emc_docs/user-interfaces.zh.md) |
| [emc/usr_intf/touchy](../emc/usr_intf/touchy/) | 面向触摸操作的 GTK 界面 | [详解](emc_docs/user-interfaces.zh.md) |
| [hal](../hal/) | HAL 核心库及能力组织 | [详解](hal_docs/README.zh.md) |
| [hal/classicladder](../hal/classicladder/) | 梯形图逻辑、编辑及协议支持 | [详解](hal_docs/classicladder.zh.md) |
| [hal/classicladder/projects_examples](../hal/classicladder/projects_examples/) | 梯形图示例工程 | [详解](hal_docs/classicladder.zh.md) |
| [hal/components](../hal/components/) | 可复用信号与控制组件 | [详解](hal_docs/components.zh.md) |
| [hal/drivers](../hal/drivers/) | 原生设备驱动及资源 | [详解](hal_docs/drivers.zh.md) |
| [hal/drivers/mesa-hostmot2](../hal/drivers/mesa-hostmot2/) | HostMot2 传输与 FPGA 功能适配 | [详解](hal_docs/hostmot2.zh.md) |
| [hal/drivers/mesa-hostmot2/doc](../hal/drivers/mesa-hostmot2/doc/) | 驱动设计与寄存器映射资料 | [详解](hal_docs/hostmot2.zh.md) |
| [hal/drivers/mesa-hostmot2/doc/encoder](../hal/drivers/mesa-hostmot2/doc/encoder/) | 编码器说明与图示 | [详解](hal_docs/hostmot2.zh.md) |
| [hal/drivers/mesa-hostmot2/firmware](../hal/drivers/mesa-hostmot2/firmware/) | 历史固件资源容器 | [详解](hal_docs/firmware.zh.md) |
| [hal/drivers/mesa-hostmot2/firmware/7i43](../hal/drivers/mesa-hostmot2/firmware/7i43/) | 7i43 资源分组 | [详解](hal_docs/firmware.zh.md) |
| [hal/drivers/mesa-hostmot2/firmware/7i43/CPLD](../hal/drivers/mesa-hostmot2/firmware/7i43/CPLD/) | CPLD 编程数据 | [详解](hal_docs/firmware.zh.md) |
| [hal/drivers/mesa-hostmot2/firmware/7i43/CPLD/SOURCE](../hal/drivers/mesa-hostmot2/firmware/7i43/CPLD/SOURCE/) | CPLD VHDL、约束与工程文件 | [详解](hal_docs/firmware.zh.md) |
| [hal/drivers/mesa-hostmot2/modbus](../hal/drivers/mesa-hostmot2/modbus/) | HostMot2 Modbus 生成器及模板 | [详解](hal_docs/hostmot2.zh.md) |
| [hal/drivers/pluto_servo_firmware](../hal/drivers/pluto_servo_firmware/) | Pluto 伺服 HDL 与固件资源 | [详解](hal_docs/firmware.zh.md) |
| [hal/drivers/pluto_step_firmware](../hal/drivers/pluto_step_firmware/) | Pluto 步进 HDL 与固件资源 | [详解](hal_docs/firmware.zh.md) |
| [hal/user_comps](../hal/user_comps/) | 用户态 HAL 程序与设备适配 | [详解](hal_docs/user-components.zh.md) |
| [hal/user_comps/huanyang-vfd](../hal/user_comps/huanyang-vfd/) | Huanyang 变频器协议与驱动 | [详解](hal_docs/modbus-vfd.zh.md) |
| [hal/user_comps/huanyang-vfd/config-files](../hal/user_comps/huanyang-vfd/config-files/) | HAL 与面板配置示例 | [详解](hal_docs/modbus-vfd.zh.md) |
| [hal/user_comps/mb2hal](../hal/user_comps/mb2hal/) | 可配置 Modbus/HAL 桥接 | [详解](hal_docs/modbus-vfd.zh.md) |
| [hal/user_comps/mb2hal/examples](../hal/user_comps/mb2hal/examples/) | Modbus 桥接示例配置 | [详解](hal_docs/modbus-vfd.zh.md) |
| [hal/user_comps/mb2hal/examples/mb2hal_example_01_arduino](../hal/user_comps/mb2hal/examples/mb2hal_example_01_arduino/) | Arduino 对端示例草图程序 | [详解](hal_docs/modbus-vfd.zh.md) |
| [hal/user_comps/mb2hal/examples/mb2hal_example_01_arduino/Modbusino](../hal/user_comps/mb2hal/examples/mb2hal_example_01_arduino/Modbusino/) | Arduino 示例使用的支持库 | [详解](hal_docs/modbus-vfd.zh.md) |
| [hal/user_comps/mb2hal/tests](../hal/user_comps/mb2hal/tests/) | INI 测试配置 | [详解](hal_docs/modbus-vfd.zh.md) |
| [hal/user_comps/pi500_vfd](../hal/user_comps/pi500_vfd/) | PI500 变频器组件 | [详解](hal_docs/modbus-vfd.zh.md) |
| [hal/user_comps/vfdb_vfd](../hal/user_comps/vfdb_vfd/) | VFDB 变频器驱动 | [详解](hal_docs/modbus-vfd.zh.md) |
| [hal/user_comps/vfs11_vfd](../hal/user_comps/vfs11_vfd/) | VFS11 变频器驱动及连接示例 | [详解](hal_docs/modbus-vfd.zh.md) |
| [hal/user_comps/vismach](../hal/user_comps/vismach/) | 机械机构可视化脚本 | [详解](hal_docs/user-components.zh.md) |
| [hal/user_comps/wj200_vfd](../hal/user_comps/wj200_vfd/) | WJ200 变频器组件 | [详解](hal_docs/modbus-vfd.zh.md) |
| [hal/user_comps/xhc-whb04b-6](../hal/user_comps/xhc-whb04b-6/) | USB 手轮、显示及 HAL 适配 | [详解](hal_docs/pendant.zh.md) |
| [hal/utils](../hal/utils/) | HAL 配置、观测与生成工具 | [详解](hal_docs/tools.zh.md) |
| [libnml](../libnml/) | 消息通信与原生公共支持库 | [详解](libnml_docs/README.zh.md) |
| [libnml/buffer](../libnml/buffer/) | 内存与传输缓冲实现 | [详解](libnml_docs/messaging.zh.md) |
| [libnml/cms](../libnml/cms/) | 通信管理与编码层 | [详解](libnml_docs/messaging.zh.md) |
| [libnml/inifile](../libnml/inifile/) | 通用 INI 解析与查询工具 | [详解](libnml_docs/support.zh.md) |
| [libnml/linklist](../libnml/linklist/) | 原生链表实现 | [详解](libnml_docs/support.zh.md) |
| [libnml/nml](../libnml/nml/) | 原生消息通道与类 | [详解](libnml_docs/messaging.zh.md) |
| [libnml/os_intf](../libnml/os_intf/) | 操作系统共享内存、信号量及定时封装 | [详解](libnml_docs/messaging.zh.md) |
| [libnml/posemath](../libnml/posemath/) | 位姿、向量、旋转及几何运算 | [详解](libnml_docs/support.zh.md) |
| [libnml/rcs](../libnml/rcs/) | 公共 RCS 声明与诊断支持 | [详解](libnml_docs/messaging.zh.md) |
| [m4](../m4/) | Autoconf 编译器与依赖检测宏 | [详解](m4_docs/README.zh.md) |
| [module_helper](../module_helper/) | 受限制的原生模块加载辅助程序 | [详解](module_helper_docs/README.zh.md) |
| [po](../po/) | 原生消息模板与译文 | [详解](po_docs/README.zh.md) |
| [po/gmoccapy](../po/gmoccapy/) | Gmoccapy 专用翻译目录 | [详解](po_docs/README.zh.md) |
| [rtapi](../rtapi/) | 实时运行环境抽象与后端 | [详解](rtapi_docs/README.zh.md) |
| [rtapi/examples](../rtapi/examples/) | 历史运行环境示例 | [详解](rtapi_docs/examples.zh.md) |
| [rtapi/examples/extint](../rtapi/examples/extint/) | 外部中断示例 | [详解](rtapi_docs/examples.zh.md) |
| [rtapi/examples/fifo](../rtapi/examples/fifo/) | 实时侧与用户态 FIFO 交换 | [详解](rtapi_docs/examples.zh.md) |
| [rtapi/examples/semaphore](../rtapi/examples/semaphore/) | 信号量任务协调 | [详解](rtapi_docs/examples.zh.md) |
| [rtapi/examples/shmem](../rtapi/examples/shmem/) | 共享内存交换 | [详解](rtapi_docs/examples.zh.md) |
| [rtapi/examples/timer](../rtapi/examples/timer/) | 周期任务定时 | [详解](rtapi_docs/examples.zh.md) |
| [tests](../tests/) | 历史内核数学符号诊断 | [详解](tests_docs/README.zh.md) |

## 文档目录

`docs_src/` 保存总览、构建说明及此索引。下列子目录按源码模块保存双语详解：

- [emc_docs](emc_docs/README.zh.md)
- [hal_docs](hal_docs/README.zh.md)
- [libnml_docs](libnml_docs/README.zh.md)
- [rtapi_docs](rtapi_docs/README.zh.md)
- [m4_docs](m4_docs/README.zh.md)
- [module_helper_docs](module_helper_docs/README.zh.md)
- [po_docs](po_docs/README.zh.md)
- [tests_docs](tests_docs/README.zh.md)
