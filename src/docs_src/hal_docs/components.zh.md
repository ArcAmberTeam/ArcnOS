# 可复用 HAL 组件

[English](components.md)

[HAL 总览](README.zh.md) · [源码目录](../../hal/components/)

组件通过 HAL 引脚、参数和函数提供可复用计算或状态机，由机器 HAL 配置选择并连接。

| 功能组 | 代表源码 | 用途 |
| --- | --- | --- |
| 闭环控制 | [pid.c](../../hal/components/pid.c) | 比例、积分、微分计算 |
| 软件脉冲生成 | [stepgen.c](../../hal/components/stepgen.c)、[pwmgen.c](../../hal/components/pwmgen.c) | 软件生成步进或 PWM 信号 |
| 反馈计数 | [encoder.c](../../hal/components/encoder.c)、[counter.c](../../hal/components/counter.c) | 软件编码器与计数处理 |
| 逻辑 | [and2.comp](../../hal/components/and2.comp)、[lut5.comp](../../hal/components/lut5.comp)、[flipflop.comp](../../hal/components/flipflop.comp) | 布尔组合与逻辑状态保持 |
| 选择与运算 | [mux2.comp](../../hal/components/mux2.comp)、[sum2.comp](../../hal/components/sum2.comp)、[scale.comp](../../hal/components/scale.comp) | 选择、求和及缩放信号 |
| 信号处理 | [lowpass.comp](../../hal/components/lowpass.comp)、[debounce.c](../../hal/components/debounce.c)、[dbounce.comp](../../hal/components/dbounce.comp) | 数值滤波和输入消抖 |
| 限幅 | [limit1.comp](../../hal/components/limit1.comp)、[limit2.comp](../../hal/components/limit2.comp)、[limit3.comp](../../hal/components/limit3.comp) | 逐步增加数值、速度与加速度约束 |
| 监控与状态 | [watchdog.c](../../hal/components/watchdog.c)、[estop_latch.comp](../../hal/components/estop_latch.comp) | 看门狗及停止锁存逻辑 |
| 执行支持 | [threads.c](../../hal/components/threads.c) | 创建 HAL 执行线程 |

这是功能导航，不是完整组件清单。精确引脚名、类型、参数和函数行为，应以各 `.comp` 声明及 C 模块导出代码为准。

## 源码形式

`.comp` 文件将组件声明与实现交给 [halcompile](tools.zh.md) 处理；C 组件直接调用 HAL API 声明接口。[Submakefile](../../hal/components/Submakefile) 负责生成和组件手册规则，生成的 C 文件不应被当作原始规格。

软件 `stepgen`、`encoder` 与 [HostMot2](hostmot2.zh.md) 下的同名驱动模块不同，后者对接 FPGA 能力。选用哪一类会改变执行和数据路径，取决于配置的设备。

组件存在不代表机器接线、线程时序或安全系统已经验收。软件停止锁存只是一个逻辑组件，不能替代机器独立的安全系统。
