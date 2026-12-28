# Task 执行与辅助 I/O

[English](execution.md)

[EMC 总览](README.zh.md)

## Task

[task](../../emc/task/) 在非实时用户态协调原生命令执行：接收命令、管理执行模式、调用解释器，并等待相应运动或 I/O 条件满足后继续推进。

| 源码 | 作用 |
| --- | --- |
| [emctaskmain.cc](../../emc/task/emctaskmain.cc) | 主协调循环、命令处理、解释与执行顺序控制 |
| [emctask.cc](../../emc/task/emctask.cc) | Task 层实现支持 |
| [emccanon.cc](../../emc/task/emccanon.cc) | 将解释器规范动作转换为执行动作 |
| [taskintf.cc](../../emc/task/taskintf.cc) | 面向运动与 I/O 的原生接口 |
| [emcsvr.cc](../../emc/task/emcsvr.cc) | NML 服务入口 |
| [taskclass.hh](../../emc/task/taskclass.hh)、[taskmodule.cc](../../emc/task/taskmodule.cc) | Task 类及 Python 集成 |

程序执行将解释器预读与执行队列配合起来。命令进入通道并不等于物理动作完成。手动点动不需要解析 G-code 文件；MDI 会使用解释器动作，但其生命周期与自动运行程序不同。

## 辅助 I/O

[iotask](../../emc/iotask/) 包含 [ioControl.cc](../../emc/iotask/ioControl.cc) 与 [ioControl_v2.cc](../../emc/iotask/ioControl_v2.cc)，协调刀具准备、换刀、冷却等辅助操作，与 Task 交换状态，并通过 HAL 连接外部逻辑。具体实现由配置选择。

换刀可能需要多个请求与应答步骤。I/O 协调器负责握手流程，[tooldata](configuration.zh.md) 负责刀具记录。与运动同步的输出另外经过 Motion/轨迹规划路径，不能把所有机器 I/O 都归入 `iotask/`。

## 边界

Task 负责任务调度，[Motion](motion.zh.md) 负责周期运动计算。产品 Controller 的控制权和请求规则位于原生 API 上层，不替代 Task 自身的执行约束。
