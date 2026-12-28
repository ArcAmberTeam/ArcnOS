# Complete source-directory index

[中文版](directory-index.zh.md)

[Source guide](README.md)

Paths below are relative to `src/`. Each row links to the actual directory and a functional guide. Generated build/cache directories are excluded. The documentation tree is described after the source table.

| Directory | Responsibility | Detailed guide |
| --- | --- | --- |
| [emc](../emc/) | Native numerical-control core and interfaces | [Guide](emc_docs/README.md) |
| [emc/canterp](../emc/canterp/) | Printed canonical-command interpreter | [Guide](emc_docs/interpreter.md) |
| [emc/ini](../emc/ini/) | Machine INI application to native subsystems | [Guide](emc_docs/configuration.md) |
| [emc/iotask](../emc/iotask/) | Auxiliary I/O and tool-change handshakes | [Guide](emc_docs/execution.md) |
| [emc/kinematics](../emc/kinematics/) | Joint and axis coordinate transformations | [Guide](emc_docs/kinematics.md) |
| [emc/motion](../emc/motion/) | Real-time motion, jogging, and homing | [Guide](emc_docs/motion.md) |
| [emc/motion-logger](../emc/motion-logger/) | Diagnostic motion-command logging endpoint | [Guide](emc_docs/motion.md) |
| [emc/nml_intf](../emc/nml_intf/) | LinuxCNC messages and canonical contracts | [Guide](emc_docs/interfaces.md) |
| [emc/pythonplugin](../emc/pythonplugin/) | Embedded Python plugin support | [Guide](emc_docs/interpreter.md) |
| [emc/rs274ngc](../emc/rs274ngc/) | G/M-code semantics and interpretation | [Guide](emc_docs/interpreter.md) |
| [emc/sai](../emc/sai/) | Standalone RS274 interpreter front end | [Guide](emc_docs/interpreter.md) |
| [emc/task](../emc/task/) | Native command and execution coordination | [Guide](emc_docs/execution.md) |
| [emc/tooldata](../emc/tooldata/) | Tool-table storage and database cooperation | [Guide](emc_docs/configuration.md) |
| [emc/tp](../emc/tp/) | Trajectory queues, timing, and blending | [Guide](emc_docs/motion.md) |
| [emc/usr_intf](../emc/usr_intf/) | Native bindings, UIs, and configuration tools | [Guide](emc_docs/user-interfaces.md) |
| [emc/usr_intf/gmoccapy](../emc/usr_intf/gmoccapy/) | Gmoccapy GTK UI and support | [Guide](emc_docs/user-interfaces.md) |
| [emc/usr_intf/gremlin](../emc/usr_intf/gremlin/) | GTK toolpath-preview widget | [Guide](emc_docs/user-interfaces.md) |
| [emc/usr_intf/gscreen](../emc/usr_intf/gscreen/) | GTK machine-screen framework | [Guide](emc_docs/user-interfaces.md) |
| [emc/usr_intf/mdro](../emc/usr_intf/mdro/) | Manual digital readout | [Guide](emc_docs/user-interfaces.md) |
| [emc/usr_intf/pncconf](../emc/usr_intf/pncconf/) | Machine configuration wizard and file generators | [Guide](emc_docs/user-interfaces.md) |
| [emc/usr_intf/pncconf/pncconf-help](../emc/usr_intf/pncconf/pncconf-help/) | Wizard help text and illustrations | [Guide](emc_docs/user-interfaces.md) |
| [emc/usr_intf/python-interface](../emc/usr_intf/python-interface/) | Compiled linuxcnc Python binding | [Guide](emc_docs/interfaces.md) |
| [emc/usr_intf/python-tools](../emc/usr_intf/python-tools/) | Standalone Python tools | [Guide](emc_docs/user-interfaces.md) |
| [emc/usr_intf/pyui](../emc/usr_intf/pyui/) | Panel UI configuration and commands | [Guide](emc_docs/user-interfaces.md) |
| [emc/usr_intf/stepconf](../emc/usr_intf/stepconf/) | Stepper-oriented configuration wizard | [Guide](emc_docs/user-interfaces.md) |
| [emc/usr_intf/tk-support](../emc/usr_intf/tk-support/) | Tk/Togl OpenGL integration | [Guide](emc_docs/user-interfaces.md) |
| [emc/usr_intf/touchy](../emc/usr_intf/touchy/) | Touch-oriented GTK interface | [Guide](emc_docs/user-interfaces.md) |
| [hal](../hal/) | HAL library and capability composition | [Guide](hal_docs/README.md) |
| [hal/classicladder](../hal/classicladder/) | Ladder logic, editing, and protocol support | [Guide](hal_docs/classicladder.md) |
| [hal/classicladder/projects_examples](../hal/classicladder/projects_examples/) | Example ladder projects | [Guide](hal_docs/classicladder.md) |
| [hal/components](../hal/components/) | Reusable signal/control components | [Guide](hal_docs/components.md) |
| [hal/drivers](../hal/drivers/) | Native device drivers and resources | [Guide](hal_docs/drivers.md) |
| [hal/drivers/mesa-hostmot2](../hal/drivers/mesa-hostmot2/) | HostMot2 transport and FPGA feature adaptation | [Guide](hal_docs/hostmot2.md) |
| [hal/drivers/mesa-hostmot2/doc](../hal/drivers/mesa-hostmot2/doc/) | Driver design and register-map notes | [Guide](hal_docs/hostmot2.md) |
| [hal/drivers/mesa-hostmot2/doc/encoder](../hal/drivers/mesa-hostmot2/doc/encoder/) | Encoder explanation and diagrams | [Guide](hal_docs/hostmot2.md) |
| [hal/drivers/mesa-hostmot2/firmware](../hal/drivers/mesa-hostmot2/firmware/) | Historical firmware-resource container | [Guide](hal_docs/firmware.md) |
| [hal/drivers/mesa-hostmot2/firmware/7i43](../hal/drivers/mesa-hostmot2/firmware/7i43/) | 7i43 resource grouping | [Guide](hal_docs/firmware.md) |
| [hal/drivers/mesa-hostmot2/firmware/7i43/CPLD](../hal/drivers/mesa-hostmot2/firmware/7i43/CPLD/) | CPLD programming data | [Guide](hal_docs/firmware.md) |
| [hal/drivers/mesa-hostmot2/firmware/7i43/CPLD/SOURCE](../hal/drivers/mesa-hostmot2/firmware/7i43/CPLD/SOURCE/) | CPLD VHDL, constraints, and project files | [Guide](hal_docs/firmware.md) |
| [hal/drivers/mesa-hostmot2/modbus](../hal/drivers/mesa-hostmot2/modbus/) | HostMot2 Modbus generator and templates | [Guide](hal_docs/hostmot2.md) |
| [hal/drivers/pluto_servo_firmware](../hal/drivers/pluto_servo_firmware/) | Pluto servo HDL and firmware resources | [Guide](hal_docs/firmware.md) |
| [hal/drivers/pluto_step_firmware](../hal/drivers/pluto_step_firmware/) | Pluto stepper HDL and firmware resources | [Guide](hal_docs/firmware.md) |
| [hal/user_comps](../hal/user_comps/) | User-space HAL programs and device adapters | [Guide](hal_docs/user-components.md) |
| [hal/user_comps/huanyang-vfd](../hal/user_comps/huanyang-vfd/) | Huanyang VFD protocol and driver | [Guide](hal_docs/modbus-vfd.md) |
| [hal/user_comps/huanyang-vfd/config-files](../hal/user_comps/huanyang-vfd/config-files/) | Example HAL and panel configuration | [Guide](hal_docs/modbus-vfd.md) |
| [hal/user_comps/mb2hal](../hal/user_comps/mb2hal/) | Configurable Modbus/HAL bridge | [Guide](hal_docs/modbus-vfd.md) |
| [hal/user_comps/mb2hal/examples](../hal/user_comps/mb2hal/examples/) | Modbus bridge example configuration | [Guide](hal_docs/modbus-vfd.md) |
| [hal/user_comps/mb2hal/examples/mb2hal_example_01_arduino](../hal/user_comps/mb2hal/examples/mb2hal_example_01_arduino/) | Example Arduino peer sketch | [Guide](hal_docs/modbus-vfd.md) |
| [hal/user_comps/mb2hal/examples/mb2hal_example_01_arduino/Modbusino](../hal/user_comps/mb2hal/examples/mb2hal_example_01_arduino/Modbusino/) | Supporting library for the Arduino example | [Guide](hal_docs/modbus-vfd.md) |
| [hal/user_comps/mb2hal/tests](../hal/user_comps/mb2hal/tests/) | INI test configurations | [Guide](hal_docs/modbus-vfd.md) |
| [hal/user_comps/pi500_vfd](../hal/user_comps/pi500_vfd/) | PI500 VFD component | [Guide](hal_docs/modbus-vfd.md) |
| [hal/user_comps/vfdb_vfd](../hal/user_comps/vfdb_vfd/) | VFDB VFD driver | [Guide](hal_docs/modbus-vfd.md) |
| [hal/user_comps/vfs11_vfd](../hal/user_comps/vfs11_vfd/) | VFS11 VFD driver and connection examples | [Guide](hal_docs/modbus-vfd.md) |
| [hal/user_comps/vismach](../hal/user_comps/vismach/) | Machine-mechanism visualization scripts | [Guide](hal_docs/user-components.md) |
| [hal/user_comps/wj200_vfd](../hal/user_comps/wj200_vfd/) | WJ200 VFD component | [Guide](hal_docs/modbus-vfd.md) |
| [hal/user_comps/xhc-whb04b-6](../hal/user_comps/xhc-whb04b-6/) | USB pendant, display, and HAL adaptation | [Guide](hal_docs/pendant.md) |
| [hal/utils](../hal/utils/) | HAL configuration, inspection, and generation | [Guide](hal_docs/tools.md) |
| [libnml](../libnml/) | Messaging and shared native support libraries | [Guide](libnml_docs/README.md) |
| [libnml/buffer](../libnml/buffer/) | Memory and transport buffer implementations | [Guide](libnml_docs/messaging.md) |
| [libnml/cms](../libnml/cms/) | Communication-management and encoding layer | [Guide](libnml_docs/messaging.md) |
| [libnml/inifile](../libnml/inifile/) | General INI parser and query tool | [Guide](libnml_docs/support.md) |
| [libnml/linklist](../libnml/linklist/) | Native linked-list implementation | [Guide](libnml_docs/support.md) |
| [libnml/nml](../libnml/nml/) | Native messaging channels and classes | [Guide](libnml_docs/messaging.md) |
| [libnml/os_intf](../libnml/os_intf/) | OS shared-memory, semaphore, and timer wrappers | [Guide](libnml_docs/messaging.md) |
| [libnml/posemath](../libnml/posemath/) | Pose, vector, rotation, and geometry mathematics | [Guide](libnml_docs/support.md) |
| [libnml/rcs](../libnml/rcs/) | Common RCS declarations and diagnostics | [Guide](libnml_docs/messaging.md) |
| [m4](../m4/) | Autoconf compiler/dependency macros | [Guide](m4_docs/README.md) |
| [module_helper](../module_helper/) | Restricted native module-loading helper | [Guide](module_helper_docs/README.md) |
| [po](../po/) | Native message templates and translations | [Guide](po_docs/README.md) |
| [po/gmoccapy](../po/gmoccapy/) | Gmoccapy-specific translation catalogs | [Guide](po_docs/README.md) |
| [rtapi](../rtapi/) | Real-time runtime abstraction and backends | [Guide](rtapi_docs/README.md) |
| [rtapi/examples](../rtapi/examples/) | Historical runtime examples | [Guide](rtapi_docs/examples.md) |
| [rtapi/examples/extint](../rtapi/examples/extint/) | External interrupt example | [Guide](rtapi_docs/examples.md) |
| [rtapi/examples/fifo](../rtapi/examples/fifo/) | Real-time/user-space FIFO exchange | [Guide](rtapi_docs/examples.md) |
| [rtapi/examples/semaphore](../rtapi/examples/semaphore/) | Task coordination with semaphores | [Guide](rtapi_docs/examples.md) |
| [rtapi/examples/shmem](../rtapi/examples/shmem/) | Shared-memory exchange | [Guide](rtapi_docs/examples.md) |
| [rtapi/examples/timer](../rtapi/examples/timer/) | Periodic task timing | [Guide](rtapi_docs/examples.md) |
| [tests](../tests/) | Historical kernel math-symbol diagnostic | [Guide](tests_docs/README.md) |

## Documentation directories

`docs_src/` holds the overview, build guide, and this index. The following child directories hold bilingual detail pages by source module:

- [emc_docs](emc_docs/README.md)
- [hal_docs](hal_docs/README.md)
- [libnml_docs](libnml_docs/README.md)
- [rtapi_docs](rtapi_docs/README.md)
- [m4_docs](m4_docs/README.md)
- [module_helper_docs](module_helper_docs/README.md)
- [po_docs](po_docs/README.md)
- [tests_docs](tests_docs/README.md)
