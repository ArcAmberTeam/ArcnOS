# INI 解析、位姿数学与链表支持

[English](support.md)

[基础库总览](README.zh.md)

## inifile

[inifile](../../libnml/inifile/) 提供可复用 INI 读取器。[inifile.hh](../../libnml/inifile/inifile.hh) 声明 `IniFile`，`inifile.cc` 实现解析，`inifile.h` 提供 C 接口，`inivar.cc` 实现配置值查询工具。

解析器负责文件结构和数值访问；轴、关节、轨迹、主轴等配置含义由 [emc/ini](../emc_docs/configuration.zh.md) 应用。分开这两层后，多个原生调用方可以复用解析能力，而无需引入机床配置策略。

## posemath

[posemath](../../libnml/posemath/) 提供向量、旋转、位姿及几何计算。[posemath.h](../../libnml/posemath/posemath.h) 是主要接口，`_posemath.c`、`posemath.cc` 包含 C/C++ 实现，`gomath.c/.h`、`sincos.c/.h` 提供其他数学支持。

运动、轨迹规划、运动学等原生模块使用这些基础运算。位姿运算本身只是数学运算，不能决定某台机器应选哪个运动学模型或坐标系。

## linklist

[linklist](../../libnml/linklist/) 包含 `linklist.hh`、`linklist.cc`，提供原生库使用的链表存储支持。这是既有实现支持模块，不是新应用的通用工具层。

哪些对象进入哪个库，应以构建片段为准。这些辅助库不负责界面行为或网络服务生命周期。
