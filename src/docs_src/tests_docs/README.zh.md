# 源码目录中的历史诊断

[English](README.md)

[源码总览](../README.zh.md) · [源码目录](../../tests/)

`src/tests/` 包含 [mathtest.c](../../tests/mathtest.c)，用于诊断可加载内核模块中的数学符号未解析问题。它调用数学函数并包含内核模块头文件，是历史诊断源码，不是完整 LinuxCNC 回归测试集。

| 位置 | 含义 |
| --- | --- |
| [src/tests](../../tests/) | 此处的源码级数学诊断 |
| 仓库根层 [tests](../../../tests/) | 原生回归场景及支持 |
| 仓库根层 [unit_tests](../../../unit_tests/) | 原生单元测试源码 |
| [app](../../../app/) 各模块的测试目录 | 由各模块维护的产品应用测试 |
| [.github/ci](../../../.github/ci/) | 当前 CI 验证入口 |

相同目录名可能属于不同模块。例如，`app/launcher/tests/` 检查应用启动行为，`src/tests/mathtest.c` 则关注原生内核数学符号。

不能把该文件中的历史内核假设当成当前后端兼容性结论。构建和源码测试只在 GitHub 托管 CI 中运行；阅读源码说明时，不编译、加载或执行这个模块。
