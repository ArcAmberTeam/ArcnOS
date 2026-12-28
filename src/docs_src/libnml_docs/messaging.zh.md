# NML 消息通信层次

[English](messaging.md)

[基础库总览](README.zh.md)

## 通道与存储层

[nml](../../libnml/nml/) 提供调用方使用的原生消息类。[nml.hh](../../libnml/nml/nml.hh) 和 [nml.cc](../../libnml/nml/nml.cc) 定义、实现通道；`nmlmsg.*` 定义基础消息；`cmd_msg.*`、`stat_msg.*` 提供命令与状态消息支持；`nml_srv.*`、`nmldiag.*` 负责服务端及诊断。

[cms](../../libnml/cms/) 承担下层通信管理。`cms.hh/.cc` 是核心接口，`cms_cfg.*` 处理配置，`cms_up.*` 及相关 updater 实现支持数据编码，`cms_srv.*` 和 `tcp_srv.cc` 处理服务端操作。

[buffer](../../libnml/buffer/) 实现不同存储/传输方式：

| 入口 | 作用 |
| --- | --- |
| `locmem.*` | 本地内存 |
| `shmem.*` | 共享内存缓冲 |
| `tcpmem.*` | TCP 访问 |
| `physmem.*` | 物理内存抽象 |
| `memsem.*` | 内存信号量支持 |
| `sendn.*`、`recvn.*` | socket 传输辅助函数 |
| `phantom.*` | 占位缓冲实现 |

实际通道配置决定采用哪种机制。NML 不等于 TCP，NML 使用的共享内存也不同于 Motion 专用命令/状态结构。

## 操作系统与公共支持

[os_intf](../../libnml/os_intf/) 用 `shm.*`、`sem.*`、`timer.*` 及底层 C 实现封装原生能力。[rcs](../../libnml/rcs/) 通过 `rcs.hh` 提供公共声明，`rcs_print.*` 处理输出，`rcs_exit.*` 处理退出支持。

跟踪一条控制消息时，先看 `emc/nml_intf/` 中的定义，再跟踪 NML 通道使用，最后查看配置选择的 CMS/缓冲实现。这些库负责表达和传输数据，机床执行策略仍由调用它们的控制模块承担。
