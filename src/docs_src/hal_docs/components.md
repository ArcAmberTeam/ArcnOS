# Reusable HAL components

[中文版](components.zh.md)

[HAL overview](README.md) · [Source](../../hal/components/)

Components implement reusable calculations or state machines with HAL pins, parameters, and functions. Machine HAL configuration selects and connects them.

| Function group | Representative sources | Purpose |
| --- | --- | --- |
| Closed-loop control | [pid.c](../../hal/components/pid.c) | Proportional/integral/derivative calculations |
| Software pulse generation | [stepgen.c](../../hal/components/stepgen.c), [pwmgen.c](../../hal/components/pwmgen.c) | Software-generated step or PWM signals |
| Feedback counting | [encoder.c](../../hal/components/encoder.c), [counter.c](../../hal/components/counter.c) | Software encoder/count processing |
| Logic | [and2.comp](../../hal/components/and2.comp), [lut5.comp](../../hal/components/lut5.comp), [flipflop.comp](../../hal/components/flipflop.comp) | Boolean combination and stored logic state |
| Selection and arithmetic | [mux2.comp](../../hal/components/mux2.comp), [sum2.comp](../../hal/components/sum2.comp), [scale.comp](../../hal/components/scale.comp) | Select, sum, and scale signals |
| Signal conditioning | [lowpass.comp](../../hal/components/lowpass.comp), [debounce.c](../../hal/components/debounce.c), [dbounce.comp](../../hal/components/dbounce.comp) | Filter values and reject input chatter |
| Limits | [limit1.comp](../../hal/components/limit1.comp), [limit2.comp](../../hal/components/limit2.comp), [limit3.comp](../../hal/components/limit3.comp) | Progressively constrain value, velocity, and acceleration |
| Monitoring and state | [watchdog.c](../../hal/components/watchdog.c), [estop_latch.comp](../../hal/components/estop_latch.comp) | Watchdog and stop-latch logic |
| Execution support | [threads.c](../../hal/components/threads.c) | Create HAL execution threads |

This is a functional map, not an exhaustive component catalog. Each `.comp` declaration and C module's export code define the precise pin names, types, parameters, and function behavior.

## Source forms

A `.comp` file combines a component declaration and implementation for [halcompile](tools.md). C components declare interfaces through HAL APIs directly. [Submakefile](../../hal/components/Submakefile) owns generation and component-manual rules; generated C should not be mistaken for the original specification.

Software `stepgen`/`encoder` components differ from similarly named [HostMot2](hostmot2.md) driver modules: the latter expose FPGA capabilities. Choosing one changes the execution/data path and depends on the configured device.

Component availability does not establish machine wiring, thread timing, or safety-system acceptance. A software stop latch is one logic component, not a substitute for the machine's independent safety system.
