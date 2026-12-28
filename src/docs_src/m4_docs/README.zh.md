# Autoconf 宏库

[English](README.md)

[源码总览](../README.zh.md) · [源码目录](../../m4/)

`m4/` 保存原生 Autoconf 配置流程使用的宏，用于判断编译器和依赖是否满足构建要求，不执行机器控制逻辑。

| 文件 | 用途 |
| --- | --- |
| [ax_boost_base.m4](../../m4/ax_boost_base.m4) | 查找、检查 Boost |
| [ax_boost_python.m4](../../m4/ax_boost_python.m4) | Boost.Python 依赖检查 |
| [ax_cxx_compile_stdcxx.m4](../../m4/ax_cxx_compile_stdcxx.m4) | 通用 C++ 标准特性检查 |
| [ax_cxx_compile_stdcxx_17.m4](../../m4/ax_cxx_compile_stdcxx_17.m4) | C++17 专用宏入口 |
| [ax_python.m4](../../m4/ax_python.m4) | Python 检测支持 |
| [ax_python_devel.m4](../../m4/ax_python_devel.m4) | Python 开发头文件和库检查 |
| [ax_require_defined.m4](../../m4/ax_require_defined.m4) | 确保所需宏存在 |

[configure.ac](../../configure.ac) 负责选择和组合检查，[autogen.sh](../../autogen.sh) 参与生成 configure 所需内容。依赖检查通过，只能说明构建前提满足，不代表已安装机器可正常运行。

这里没有下层源码目录。仅在 CI 执行的边界见[构建约定](../build.zh.md)。
