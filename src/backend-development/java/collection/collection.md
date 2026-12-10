---
title: Java 集合框架
icon: diagram-project
tag:
  - Java
---

## 一. 线程基础与生命周期（线程怎么创建、调度与通信）

### X 进程、线程与虚拟线程（`Virtual Threads` 协程对比与调度模型）

### X 线程创建方式与核心方法辨析（`Thread` / `Runnable` / `Callable`、`start` vs `run`、`sleep` vs `wait`）

### X Java 线程六大生命周期状态流转（`NEW`、`RUNNABLE`、`BLOCKED`、`WAITING`、`TIMED_WAITING`、`TERMINATED`）

### X 线程优雅停止与精准通信（协作式中断 `interrupt`、`wait/notify` vs `LockSupport.park/unpark`）


## 二. JMM 内存模型与并发三大特性（多线程下内存怎么不乱套）

### X 并发三大核心问题与硬件根源（原子性、可见性、有序性、CPU 多级缓存与指令重排）

### X JMM（Java 内存模型）抽象架构（主内存与工作内存交互协议）

### X `volatile` 关键字底层原理（可见性、禁止指令重排、内存屏障 `Memory Barrier` 与非原子性边界）

### X `happens-before`（先行发生）原则（核心规则与跨线程可见性判定）


## 三. 锁机制全景：`synchronized` 与 `Lock` 体系（怎么保证互斥访问）

### X 锁设计分类全景（悲观锁 vs 乐观锁、公平锁 vs 非公平锁、可重入锁、自旋锁）

### X `synchronized` 底层原理（`monitorenter/monitorexit`、对象头 `Mark Word`、`ObjectMonitor` 管程）

### X JDK 6+ `synchronized` 锁升级与优化（无锁 → 偏向锁废弃演进 → 轻量级锁 → 重量级锁、锁消除与锁粗化）

### X `ReentrantLock` 与 `synchronized` 深度对比（可中断、超时获取、公平性、`Condition` 多条件分组唤醒）

### X 读写锁演进（`ReentrantReadWriteLock` 写饥饿痛点 → `StampedLock` 乐观读机制）


## 四. CAS、原子类与 AQS 核心框架（JUC 无锁与同步器基石）

### X CAS（Compare-And-Swap）底层原理与缺陷（`Unsafe`、`LOCK CMPXCHG`、ABA 问题与 `AtomicStampedReference`、自旋开销）

### X JUC 原子类全景（基本/数组/引用类型原子类、`LongAdder` 分段 `Cell` 槽位高并发优化）

### X AQS（`AbstractQueuedSynchronizer`）核心原理（`volatile state` 状态、CLH 双向等待队列、独占与共享模板模式）


## 五. 线程池与异步编排（怎么高效管理线程与任务）

### X 线程池核心价值与 `Executors` 禁用规范（资源复用、并发管控与 OOM 隐患规避）

### X `ThreadPoolExecutor` 七大核心参数与任务执行链路（核心线程 → 阻塞队列 → 非核心线程 → 拒绝策略）

### X 阻塞队列与四大拒绝策略选型（`ArrayBlockingQueue` / `LinkedBlockingQueue` / `SynchronousQueue`、四种内置 Handler）

### X 线程池参数配置与动态调优（CPU 密集型 vs I/O 密集型估算、动态线程池监控与调参）

### X 异步编程与任务编排（`Future` 局限与 `CompletableFuture` 链式异步组合、`allOf/anyOf` 与自定义线程池隔离）


## 六. 并发工具类与 `ThreadLocal`（多线程协作与线程封闭）

### X 线程协作四大同步器（`CountDownLatch`、`CyclicBarrier`、`Semaphore`、`Exchanger` 原理与场景对比）

### X `ThreadLocal` 底层原理与内存泄漏治理（`ThreadLocalMap` 结构、弱引用 `Key` 与强引用 `Value`、`remove()` 规范）

### X 跨线程上下文传递（`InheritableThreadLocal` 与线程池场景 `TransmittableThreadLocal`）

### X 并发容器体系衔接（`ConcurrentHashMap`、`CopyOnWriteArrayList`、`ConcurrentLinkedQueue` 与阻塞队列）


## 七. 高并发实战避坑与线上排障（死锁定位与并发调优）

### X 死锁产生条件、预防策略与线上排查（`jps` + `jstack` 与 Arthas `thread -b` 定位死锁、CPU 100% 排查链路）

### X 伪共享（False Sharing）与缓存行填充（CPU 64 字节 Cache Line 与 `@Contended` 注解优化）

### X 高并发开发高频生产避坑（DCL 单例漏加 `volatile`、`submit()` 吞异常、非线程安全工具类共享、锁粒度过大）
