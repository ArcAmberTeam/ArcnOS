# HAL core library and Python bindings

[中文版](core-library.zh.md)

[HAL overview](README.md)

## Core concepts

| Object | Meaning |
| --- | --- |
| Component | A registered owner of pins, parameters, and functions |
| Pin | A typed input, output, or bidirectional connection endpoint |
| Signal | Shared value connecting compatible pins, subject to writer/direction rules |
| Parameter | Component setting or exposed value; it is not a signal connection endpoint |
| Function | A periodic operation exported by a real-time component |
| Thread | Ordered execution of functions at a configured period |

Pin direction is relative to the component. A feedback producer's pin is an output even if it represents a physical device input. A signal connection shares data; it does not by itself schedule the component's calculations.

## Public API and lifecycle

[hal.h](../../hal/hal.h) declares the interface; [hal_lib.c](../../hal/hal_lib.c) implements it.

1. `hal_init` registers a component.
2. `hal_malloc` allocates shared HAL data.
3. `hal_pin_*_new[f]` and `hal_param_*_new[f]` publish typed interfaces.
4. A real-time component can export functions with `hal_export_funct`; thread membership is configured separately.
5. `hal_ready` marks initialization complete.
6. `hal_exit` removes the component's owned objects when it exits.

`hal_signal_new` and `hal_link` create and connect signals. `hal_create_thread` and `hal_add_funct_to_thread` provide thread/function configuration. These are native API entry points, not instructions to rewire a running machine.

## Runtime and bindings

The library uses [RTAPI](../rtapi_docs/README.md) for underlying runtime facilities. `hal_priv.h` holds internal representations; `hal_parport.h` provides parallel-port-related support.

[halmodule.cc](../../hal/halmodule.cc) implements the Python `hal` extension, including component/pin access. A Python HAL component remains a user-space participant; using the extension does not move Python calculations into a servo thread.

Read [Submakefile](../../hal/Submakefile) for the library and binding build relationships. Mixed C/C++ sources stay together because they implement one HAL capability.
