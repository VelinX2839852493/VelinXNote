---
title: Java 并发编程
icon: lock
tag:
  - Java
---

## 一. 线程基础与生命周期（线程怎么创建、调度与通信）

### X 进程 vs 线程 vs 协程（虚拟线程）

进程是操作系统资源分配的最小单位，线程是 CPU 调度的最小单位（共享进程堆与方法区，独享程序计数器与虚拟机栈）；JDK 21 正式引入**虚拟线程（`Virtual Threads`）**，由 JVM 在用户态将海量轻量级虚拟线程挂载到少量平台线程上调度，阻塞时不挂起 OS 内核线程，大幅提升高并发 I/O 吞吐。

### X 线程创建方式与核心方法辨析

四大创建方式为继承 `Thread`、实现 `Runnable`、实现 `Callable` 配合 `FutureTask`（带返回值与异常捕获）以及**线程池**（生产首选）；关键方法差异——`start()` 真正启动新线程进入就绪态，`run()` 仅在当前线程普通调用；`Thread.sleep()` 抱着锁休眠到点自动醒，`Object.wait()` 必须配合 `synchronized` 使用并**释放锁**进入等待队列。

### X Java 线程六大状态流转

如图示，`NEW`（创建未启动）→ `RUNNABLE`（合并了操作系统的**运行中 `RUNNING`** 与**就绪 `READY`** 两种子态）→ 遇 `synchronized` 锁竞争进入 `BLOCKED`；调 `wait()/join()/LockSupport.park()` 进入 `WAITING`；带超时参数进入 `TIMED_WAITING`；执行完毕或抛未捕获异常进入 `TERMINATED`。

### X 线程优雅停止与精准通信

废弃粗暴释放锁易致数据不一致的 `stop()`，改用**协作式中断机制**（`interrupt()` 置中断标志位，目标线程通过 `isInterrupted()` 或捕获 `InterruptedException` 自行清理收尾）；线程间通信除传统的 `wait/notify` 外，JUC 底层更常用 **`LockSupport.park() / unpark(thread)`**（无需提前加锁、支持先 `unpark` 后 `park` 且能精准唤醒指定线程）。


## 二. JMM 内存模型与并发三大特性（多线程下内存怎么不乱套）

### X 并发三大核心问题与硬件根源

**原子性**（操作不可分割，线程切换打断 `i++` 读改写三步）、**可见性**（CPU 多级高速缓存导致各核修改未能及时写回主存并通知其他核心）、**有序性**（编译器与处理器为压榨性能对无数据依赖的指令做**指令重排**）。

### X JMM（Java 内存模型）抽象架构

屏蔽不同硬件与操作系统的内存访问差异，规定所有共享变量存放在**主内存**，每个线程拥有私有的**工作内存**（保存共享变量副本），线程对变量的所有读写必须在工作内存中进行，再通过规范协议与主内存同步。

### X `volatile` 关键字底层原理

提供两大语义保障——**可见性**（写操作立即刷新主存并触发总线嗅探/缓存一致性协议使其他核心缓存行失效）与**禁止指令重排**（编译期在读写前后插入特定**内存屏障 `Memory Barrier`** 限制重排序）；但 **`volatile` 不保证复合操作的原子性**（如多线程 `count++` 依然线程不安全）。

### X `happens-before`（先行发生）原则

JMM 提供的跨线程可见性与有序性判定规则（如程序顺序规则、`volatile` 写先行于后续读、锁解锁先行于后续加锁、线程 `start()` 先行于线程内任意动作），前一个操作的结果对后一个操作必然可见，无需开发者死抠底层内存屏障。


## 三. 锁机制全景：`synchronized` 与 `Lock` 体系（怎么保证互斥访问）

### X 锁设计分类全景

按冲突态度分**悲观锁**（默认会冲突，先加锁再操作，如 `synchronized`、`ReentrantLock`）与**乐观锁**（默认不冲突，更新时校验版本，如 CAS、版本号机制）；按排队规则分**公平锁**（严格 FIFO 排队防饥饿，吞吐略低）与**非公平锁**（允许新线程插队抢锁减少上下文切换开销，默认策略）；此外还有**可重入锁**（同线程外层拿锁后内层可直接再拿防自我死锁）与**自旋锁**。

### X `synchronized` 底层原理

基于 JVM 内置管程（Monitor）实现，编译后同步代码块生成 `monitorenter` 与 `monitorexit` 指令，锁定信息记录在 Java **对象头的 `Mark Word`** 中，底层关联 C++ 的 `ObjectMonitor` 对象（通过 `_owner` 记录持有锁线程、`_EntryList` 存放抢锁阻塞队列、`_WaitSet` 存放 `wait` 等待线程）。

### X JDK 6+ `synchronized` 锁升级与优化

为消除早期直接调用操作系统互斥量（Mutex）导致的内核态切换重开销，引入渐进式锁升级路径：**无锁 → 偏向锁**（针对始终只有一个线程访问的零竞争场景，记录线程 ID 免 CAS；注：因维护与撤销成本高，**JDK 15+ 已默认禁用并逐步废弃偏向锁**）**→ 轻量级锁**（多线程交替或轻度竞争时，通过 CAS 修改对象头并短时自适应自旋避免挂起）**→ 重量级锁**（自旋超限或竞争激烈时升级为 OS 互斥量，未抢到锁线程挂起阻塞）；辅以**锁消除**（逃逸分析证实对象不共享则去掉锁）与**锁粗化**（循环内频繁加解锁合并为一次大范围锁）。

### X `ReentrantLock` 与 `synchronized` 深度对比

两者均为可重入悲观锁；`synchronized` 由 JVM 自动加解锁、语法简洁且随版本不断优化；`ReentrantLock` 是 API 层面实现，具备三大独有高级特性——**等待可中断**（`lockInterruptibly()`）、**可设置超时时间**（`tryLock(timeout)` 避死锁）、**支持公平锁选项**，以及可绑定多个 **`Condition` 条件变量**实现分组精准唤醒。

### X 读写锁演进（`ReentrantReadWriteLock` → `StampedLock`）

`ReentrantReadWriteLock` 实现“读读共享、读写互斥、写写互斥”，适合读多写少场景，但高并发读时易引发写线程长期抢不到锁的**写饥饿**；JDK 8 引入性能更强的 **`StampedLock`**，在悲观读、写锁之外新增**乐观读（`tryOptimisticRead`）**——读操作不加锁只获取时间戳戳记，读完校验戳记期间是否发生过写操作，彻底消除读线程对写线程的阻塞。


## 四. CAS、原子类与 AQS 核心框架（JUC 无锁与同步器基石）

### X CAS（Compare-And-Swap）底层原理与缺陷

包含内存位置 `V`、预期原值 `A`、新值 `B` 三个操作数，底层通过 `Unsafe` 类调用 CPU 原生原子指令（如 x86 的 `LOCK CMPXCHG`）实现无锁原子更新；存在**三大经典缺陷**——**ABA 问题**（值从 `A` 改 `B` 又改回 `A`，CAS 误判未变，需用 **`AtomicStampedReference`** 追加版本号解决）、**高竞争下自旋空转消耗大量 CPU**、**只能保证单个共享变量的原子操作**。

### X JUC 原子类全景

基于 CAS 封装了四大类无锁工具——基本类型（`AtomicInteger`、`AtomicLong`、`AtomicBoolean`）、数组类型（`AtomicIntegerArray`）、引用类型（`AtomicReference`、`AtomicStampedReference`）及字段更新器；针对超高并发计数热点，JDK 8 推出 **`LongAdder`**，借鉴分段思想将单一热点变量拆分为 `base` 基础值 + 多个 **`Cell` 数组槽位**，不同线程分散累加到各自槽位、求和时汇总，彻底消除 CAS 自旋冲突。

### X AQS（`AbstractQueuedSynchronizer`）核心原理

JUC 绝大多数锁与同步器（`ReentrantLock`、`Semaphore`、`CountDownLatch` 等）的共同底座；核心结构为**一个 `volatile int state` 同步状态变量 + 一条 CLH 变体双向 FIFO 线程等待队列**；子类只需按模板方法模式重写 `tryAcquire / tryRelease`（独占模式）或 `tryAcquireShared / tryReleaseShared`（共享模式）定义 `state` 变更逻辑，线程排队、阻塞唤醒与中断响应全由 AQS 统一托管。


## 五. 线程池与异步编排（怎么高效管理线程与任务）

### X 为什么必须用线程池

通过池化复用已创建线程，**降低频繁创建与销毁线程的系统开销**；任务到达时无需等待线程新建即可直接执行，**提高响应速度**；同时集中管控最大并发线程数，防止海量请求瞬间创建过多线程耗尽内存（OOM）或引发 CPU 频繁上下文切换拖垮系统。

### X `ThreadPoolExecutor` 七大核心参数与执行链路

- **七大参数**：`corePoolSize`（核心线程数）、`maximumPoolSize`（最大线程数）、`keepAliveTime`（非核心空闲线程存活时间）、`unit`（时间单位）、`workQueue`（任务阻塞队列）、`threadFactory`（线程工厂，用于命名线程便于排障）、`handler`（拒绝策略）。

- **标准执行顺序**：提交任务 → **核心线程未满**则直接创建核心线程执行 → **核心线程全满**则尝试放入**阻塞队列**排队 → **阻塞队列也满**且未达最大线程数，则创建**非核心临时线程**应急执行 → **队列与最大线程全满**，触发**拒绝策略**。

### X 阻塞队列与四大拒绝策略选型

常用队列有**有界数组队列 `ArrayBlockingQueue`**、**链表队列 `LinkedBlockingQueue`**（无参构造默认 `Integer.MAX_VALUE` 近乎无界，易致队列堆积 OOM）、**不存元素的同步移交队列 `SynchronousQueue`**（适合高吞吐缓存池）与**延迟队列 `DelayedWorkQueue`**；四大内置拒绝策略为 **`AbortPolicy`**（默认，直接抛 `RejectedExecutionException`）、**`CallerRunsPolicy`**（退回给提交任务的调用者线程自己执行，天然形成负反馈限流）、**`DiscardPolicy`**（静默丢弃新任务）与 **`DiscardOldestPolicy`**（丢弃队列头部等待最久的任务并重试入队）。

### X 禁用 `Executors` 与线程池动态调优

阿里开发手册明确禁止使用 `Executors.newFixedThreadPool / newCachedThreadPool`（分别因无界队列或无限创建线程存在 OOM 隐患），必须手动 `new ThreadPoolExecutor`；参数配置参考——**CPU 密集型**设为 `CPU 核心数 + 1`（减少上下文切换），**I/O 密集型**设为 `CPU 核心数 × 2` 或按阻塞系数估算并结合压测微调，生产上可通过暴露 `setCorePoolSize` 等接口实现**动态线程池**实时调参。

### X 异步编程与任务编排（`CompletableFuture`）

早期 `Future` 只能通过阻塞 `get()` 或轮询拿结果，无法链式组合；JDK 8 引入 **`CompletableFuture`**（实现 `Future` 与 `CompletionStage`），支持异步发起（`supplyAsync` / `runAsync`）、串行转换（`thenApply` / `thenCompose`）、双任务聚合（`thenCombine`）及多任务并行编排（`allOf` / `anyOf`），**实战务必传入自定义业务线程池**（否则默认共用全局 `ForkJoinPool.commonPool()`，一旦遇到慢 I/O 会拖垮整个应用的并行流与异步任务）。


## 六. 并发工具类与 `ThreadLocal`（多线程协作与线程封闭）

### X 线程协作四大同步器

- **`CountDownLatch`（倒计时门闩）**：让一个或多个主线程等待其他 `N` 个工作线程全部 `countDown()` 归零后再继续执行，**计数器一次性使用不可重置**（适合并行加载多源数据汇总）。

- **`CyclicBarrier`（可循环栅栏）**：让一组线程互相等待全部到达屏障点后再同时放行（支持到达后优先执行回调动作），**计数器可 `reset()` 循环复用**（适合分阶段多线程并行计算）。

- **`Semaphore`（信号量）**：维护固定数量的许可证（`acquire` 获取、`release` 归还），用于**控制同时访问特定资源的并发线程上限**（单机接口限流、连接池管控）。

- **`Exchanger`（数据交换器）**：提供同步点供两个线程成对交换各自持有的内存数据。

### X `ThreadLocal` 底层原理与内存泄漏治理

- **底层结构**：实现“线程封闭”（变量副本独享，天然线程安全）。数据并非存在 `ThreadLocal` 对象里，而是每个 `Thread` 内部维护着一张 **`ThreadLocalMap`**，以当前 `ThreadLocal` 实例为 `Key`、业务数据为 `Value` 存入 `Entry` 数组。

- **内存泄漏根源与规范**：`Entry` 继承自 `WeakReference`，将 `Key` 设为**弱引用**（外部 `ThreadLocal` 强引用断开后 `Key` 可被 GC 回收）；但 `Value` 依然是**强引用**——在线程池场景下核心线程长期存活不销毁，若不手动清理，`Key` 变 `null` 后对应的 `Value` 永远无法访问也无法回收，最终引发内存泄漏。**铁律：必须在 `try-finally` 代码块中显式调用 `threadLocal.remove()`**。

- **跨线程上下文传递**：父子新建线程传递使用 `InheritableThreadLocal`；线程池复用线程传递全链路 TraceId 或用户信息，需使用阿里开源的 **`TransmittableThreadLocal（TTL）`**。

### X 并发容器体系衔接

高并发共享容器直接选用 JUC 线程安全实现——映射用 **`ConcurrentHashMap`**（1.8 桶级 `CAS + synchronized`）、读多写少列表用 **`CopyOnWriteArrayList`**、无锁非阻塞队列用 **`ConcurrentLinkedQueue`**、生产者-消费者阻塞队列用 **`ArrayBlockingQueue` / `LinkedBlockingQueue`**。


## 七. 高并发实战避坑与线上排障（死锁定位与并发调优）

### X 死锁条件、预防与线上排查

死锁需同时满足**互斥、占有且等待、不可剥夺、循环等待**四大条件，打破任一即可预防（工程最常用**对多把锁按全局固定顺序加锁**或改用 `tryLock` 超时放弃）；线上排查先用 `jps` 查进程 PID，再执行 **`jstack <pid>`** 搜索 `Found one Java-level deadlock`（或直接用阿里 **Arthas 执行 `thread -b`** 一键揪出阻塞其他线程的罪魁祸首；排查 CPU 100% 则先用 `top -Hp` 找高占用线程转 16 进制再去 `jstack` 定位堆栈）。

### X 伪共享（False Sharing）与缓存行填充

现代 CPU 缓存以 **64 字节的缓存行（Cache Line）** 为基本读写单位。若两个独立变量恰好落在同一个缓存行内，被不同 CPU 核心的线程高频修改，会触发缓存一致性协议导致整个缓存行频繁失效被迫回主存重读，性能暴跌；解决方案是通过填充无用字段或添加 JDK 8 **`@Contended`** 注解（需开启 `-XX:-RestrictContended`），把高频写变量隔离到独立缓存行中（`LongAdder` 的 `Cell` 类即采用此优化）。

### X 高并发开发高频生产避坑

1. **双重检查锁（DCL）单例漏加 `volatile`**：`instance = new Singleton()` 非原子操作（分配内存 → 初始化对象 → 引用赋值），若无 `volatile` 禁止重排，其他线程可能拿到尚未初始化完毕的半成品对象。

2. **线程池 `submit()` 吞掉异常**：使用 `execute()` 提交任务遇未捕获异常会直接打印堆栈，而 `submit()` 会把异常封装进 `Future` 中静默吞掉，必须调用 `future.get()` 或在任务内部全量 `try-catch` 记录日志。

3. **非线程安全工具类共享**：严禁将 `SimpleDateFormat` 定义为 `static` 成员变量多线程共用，必须改用线程安全且不可变的 JDK 8 **`DateTimeFormatter`**。

4. **过度同步与锁粒度过大**：避免在锁代码块内执行 RPC 远程调用、慢 SQL 或磁盘 I/O（极易拖垮整个服务线程池），尽量缩小同步块范围或采用分段锁降低锁竞争。
