# 历史 RTAPI 示例

[English](examples.md)

[RTAPI 总览](README.zh.md) · [源码目录](../../rtapi/examples/)

这些小示例用于展示运行环境概念，部分依赖历史 API 或特定硬件假设，并非每个当前后端都支持。应作为源码示例阅读，而不是已经验证的部署步骤。

| 目录 | 文件 | 展示概念 |
| --- | --- | --- |
| [extint](../../rtapi/examples/extint/) | `extint.c` | 以并口为背景的外部中断处理 |
| [fifo](../../rtapi/examples/fifo/) | `fifotask.c`、`fifousr.c`、`common.h` | 实时侧与用户态之间的 FIFO 交换 |
| [semaphore](../../rtapi/examples/semaphore/) | `master.c`、`slave.c`、`common.h`、README | 用信号量协调任务 |
| [shmem](../../rtapi/examples/shmem/) | `shmemtask.c`、`shmemusr.c`、`common.h` | 共享内存通信 |
| [timer](../../rtapi/examples/timer/) | `timertask.c` | 周期任务定时 |

成对的 task/user 示例在 `common.h` 中定义共享数据。初始化与清理展示资源归属，运行循环展示相关机制如何使用。

运行这些示例可能启动实时任务或访问设备。仓库只允许在 GitHub 托管 CI 中构建和执行源码测试，并未授权启动实时任务。静态阅读示例不能证明后端兼容性或实际延迟。
