# XHC-WHB04B-6 pendant implementation

[中文版](pendant.zh.md)

[User-space components](user-components.md) · [Source](../../hal/user_comps/xhc-whb04b-6/)

The pendant capability keeps USB transport, decoded device state, display behavior, and HAL adaptation together.

| Files | Responsibility |
| --- | --- |
| [main.cc](../../hal/user_comps/xhc-whb04b-6/main.cc) | Executable entry |
| [usb.cc](../../hal/user_comps/xhc-whb04b-6/usb.cc), [usb.h](../../hal/user_comps/xhc-whb04b-6/usb.h) | USB communication |
| [pendant.cc](../../hal/user_comps/xhc-whb04b-6/pendant.cc), [pendant-types.h](../../hal/user_comps/xhc-whb04b-6/pendant-types.h) | Pendant behavior and typed device data |
| [hal.cc](../../hal/user_comps/xhc-whb04b-6/hal.cc), [hal.h](../../hal/user_comps/xhc-whb04b-6/hal.h) | Capability-local HAL adapter |
| [xhc-whb04b6.cc](../../hal/user_comps/xhc-whb04b-6/xhc-whb04b6.cc) | Main device integration |
| [Submakefile](../../hal/user_comps/xhc-whb04b-6/Submakefile) | Native build/link target |

The local `hal.h` is this device's adapter header; it is distinct from the public core `src/hal/hal.h`. Layout diagrams describe buttons, display, and component relationships. The existing README and example configuration describe the retained interface.

Input decoding is separate from deciding which machine action a pin triggers. Machine HAL configuration connects pendant outputs to the permitted control path. The sibling `xhc-hb04.cc` is another pendant implementation, not this module's entry point.
