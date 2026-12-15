---
title: JVM
icon: microchip
---
Java代码怎么编译的过程。



![](https://i-blog.csdnimg.cn/direct/ee393c1424d14875a0dd8d8d88fd48ff.png)



## 一. JVM 体系全景与类加载子系统（`.class` 文件是怎么进内存的）

### X HotSpot 整体架构与跨平台原理（字节码、解释执行与 JIT 即时编译）

### X 类的完整生命周期（加载、验证、准备、解析、初始化、使用、卸载）

### X 类加载器与双亲委派模型（Bootstrap / Platform / Application、双亲委派原理与作用）

### X 打破双亲委派的典型场景（JDBC SPI、Tomcat 类隔离、热部署）


## 二. 运行时数据区与对象内存布局（数据存在哪、对象长什么样）

### X 线程私有区域（程序计数器、Java 虚拟机栈与栈帧结构、本地方法栈）

### X 线程共享区域（Java 堆分代结构、方法区与元空间 Metaspace 演进）

### X 直接内存（堆外内存 `DirectMemory` 与零拷贝关联）

### X 对象的创建流程与分配优化（指针碰撞 / 空闲列表、TLAB 本地线程分配缓冲）

### X 对象的内存布局与访问定位（对象头 `Mark Word` / `Klass Pointer`、实例数据、对齐填充、直接指针）

### X 逃逸分析与栈上分配（标量替换、锁消除）


## 三. 垃圾回收机制：判死算法与回收算法（垃圾怎么找、怎么清）

### X 对象存活判定算法（引用计数法 vs 可达性分析算法、`GC Roots` 根节点枚举）

### X Java 四大引用类型（强引用、软引用、弱引用、虚引用及典型应用场景）

### X 分代收集理论与经典回收算法（标记-清除、标记-复制、标记-整理）

### X 垃圾回收底层核心细节（安全点 SafePoint、三色标记法与并发漏标问题、记忆集与卡表）


## 四. 经典与现代垃圾收集器（不同场景怎么选 GC）

### X STW（Stop-The-World）与收集器演进脉络（吞吐量优先 vs 低延迟优先）

### X 经典分代收集器（Serial / ParNew / Parallel Scavenge / CMS 原理与浮动垃圾痛点）

### X G1 收集器（Region 化内存布局、Remembered Set、Mixed GC 与可预测停顿模型）

### X 新一代超低延迟收集器（ZGC 染色指针与读屏障、分代 ZGC、Shenandoah）

### X 垃圾收集器选型对比与决策指南


## 五. JVM 性能监控、参数调优与线上排障（线上 OOM 和卡顿怎么解）

### X 常用 JVM 监控与诊断工具（`jps / jstat / jinfo / jmap / jstack`、MAT 与 Arthas）

### X 核心 JVM 启动参数配置（堆内存、元空间、栈大小、GC 日志与 OOM 自动转储）

### X 常见 `OutOfMemoryError`（OOM）类型与成因（堆溢出、元空间溢出、直接内存溢出、GC 开销超限、栈溢出）

### X GC 调优核心指标与实战思路（吞吐量、停顿时间、频繁 Minor GC / Full GC 排查）

### X 生产环境内存泄漏与 CPU 飙高完整排查流程
