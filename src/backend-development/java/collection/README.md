---
title: Java 集合框架
icon: boxes-stacked
---
集合框架就是 Java内置的包，他把一些常用数据结构封装成函数调用方便/安全。



## 一. 集合框架体系全景与迭代机制（集合大家族怎么分类与安全遍历）

### ✨[集合顶层架构全景（`Collection` 与 `Map` 双支体系）](./collection-hierarchy.md)
（`Iterable` → `Collection` 单列集合 `List` / `Set` / `Queue` vs `Map` 双列键值对体系、各容器时间与空间复杂度选型总览）

![](https://oss.javaguide.cn/github/javaguide/java/collection/java-collection-hierarchy.png)



Java 内存里装批量数据的标准工具箱，整体分成两大派系（大包）：
**`Collection`** 是“一个萝卜一个坑”的单列容器（下分有序可重复的 `List`、自动去重的 `Set`、排队进出的 `Queue`）；
**`Map`** 是“按钥匙找柜子（`Key -> Value`）”的双列字典容器。
学集合的核心就是搞清什么业务场景该拿哪个盒子装最高效。


### X ✨迭代器模式与 `fail-fast` / `fail-safe` 机制
（`Iterator`、增强 `for` 循环底层、`modCount` 版本校验抛 `ConcurrentModificationException` 原理与遍历期安全删除规范）

专门防范**“一边遍历集合，一边直接调用 `list.remove()` 删元素”**引发下标错乱漏删或直接炸崩溃的保护机制。普通集合内部记了一个修改次数计数器 `modCount`，增强 `for` 遍历时一旦发现你在外部偷改了集合结构，立刻抛异常报错止损（**`fail-fast` 快速失败**）；要想在遍历中安全删元素，必须用 **`iterator.remove()`** 或 JDK 8 的 **`list.removeIf(...)`**。

### X✨元素排序契约：`Comparable` 与 `Comparator`
（内部自然排序 `compareTo` vs 外部定制排序策略 `compare`、Lambda 链式多字段排序 `Comparator.comparing`）

告诉集合“两个对象谁排前面、谁排后面”的两种比大小规则：**`Comparable`** 是让实体类自己实现接口定死一套默认排法（比如商品默认按 ID 排）；**`Comparator`** 是临时塞给 `sort()` 或 `TreeMap` 的外部裁判（比如这次按价格升序、下次按销量降序），互不侵入原类代码。


## 二. `List` 线性表体系（有序可重复集合的源码与选型）

### ✨[`ArrayList`（动态数组） 底层源码与动态扩容机制/Array(数组)](./arraylist-growth.md)
（`Object[]` 动态数组、无参构造懒加载首次添加分配 `10` 容量、1.5 倍位运算扩容 `old + (old >> 1)` 与 `Arrays.copyOf` 内存搬迁）

**ArrayList 的底层是一个可以动态扩容的数组。**
日常写业务 95% 场景都在用的主力列表。本质就是一块**连续内存数组**

按索引查改快到极致（$O(1)$），但数组容量塞满后会自动触发 **1.5 倍扩容**（申请一块 1.5 倍大的新数组，把老数据整块搬过去）；
因此如果事先知道大概要装 1000 条数据，创建时直接传初始容量 `new ArrayList<>(1024)` 能省掉好几次扩容搬家的性能浪费。

### ✨`ArrayList` vs `LinkedList` 深度对比与工程选型
（连续内存随机访问 $O(1)$ 与 CPU 缓存行预读优势 vs 双向链表 `Node` 前后指针额外内存开销与寻址慢痛点）


面试常考对比、实战结论极度鲜明的一对：
**几乎所有业务列表无脑首选 `ArrayList`**。
很多人误以为 `LinkedList`（双向链表）增删一定更快，其实链表想在中间插删得先花 $O(n)$ 挨个摸过去找位置，而且每个节点多包两个前后指针巨费内存、对 CPU 缓存极不友好；
哪怕要做栈或队列，官方也推荐用 `ArrayDeque` 替代 `LinkedList`。

### X 传统线程安全列表与写时复制衔接
（遗留类 `Vector` 与 `Collections.synchronizedList` 全局粗粒度锁淘汰原因、读多写少场景衔接并发篇 `CopyOnWriteArrayList`）

`ArrayList` 多线程同时 `add` 会出现元素覆盖或数组越界异常；老古董 `Vector` 给每个方法粗暴加 `synchronized` 锁全表已被淘汰。真遇到多线程共享列表：读多写少用并发包里的 **`CopyOnWriteArrayList`**，高频生产消费排队直接换**阻塞队列**。


## 三. `Map` 键值映射体系（Java 集合皇冠：`HashMap` 源码全拆解）

### ✨[`HashMap` 底层数据结构演进（JDK 7 vs JDK 8）](./hashmap-evolution.md)
（数组 + 链表 → 数组 + 链表 + 红黑树、JDK 7 多线程扩容头插法环形死链 CPU 100% Bug 到 JDK 8 尾插法的演进）

`HashMap` 平时用**数组（哈希桶）** 实现 $O(1)$ 一步定位；万一不同 Key 算出了同一个桶位置（哈希冲突），就挂成**单向链表**；
JDK 8 起为了防止极端冲突（或恶意哈希碰撞攻击）把链表拉得太长退化成 $O(n)$ 慢查询，在链表过长时自动变形为 **$O(\log n)$ 的红黑树**，并把旧版易引发死循环的“头插法”改成了“尾插法”。

### ✨[`HashMap` 哈希扰动、寻址与 2 的幂次容量设计](./hashmap-hashing.md)
（高 16 位异或低 16 位 `h ^ (h >>> 16)` 混合特征、`(n - 1) & hash` 位与替代取模、`tableSizeFor` 自动对齐 2 的幂次方原理）

`HashMap` 为什么规定**数组长度永远必须是 2 的幂次方（16、32、64…）**：
因为当长度 $n$ 是 $2^k$ 时，$n - 1$ 的二进制低位全是 `1`（如 `15` 是 `1111`），直接做一次超快的位与运算 **`(n - 1) & hash`** 就等价于慢十倍的除法取模 `hash % n`！
同时先把 `hashCode` 高 16 位右移异或到低 16 位（**扰动函数**），是为了让高位特征也参与寻址，大幅减少碰撞。
**简化扩容**，扩容的时候只需要加入上一位1即可，并且里面原有的

### ✨[`HashMap` 核心 `put` 流程、树化阈值与 2 倍扩容](./hashmap-put.md)

（懒初始化 16 容量 → 桶寻址 → 覆盖或尾插 → 链表长度 $\ge 8$ **且**数组长度 $\ge 64$ 转红黑树、退化阈值 `6`、负载因子 `0.75` 与高低位链表免重算 hash 扩容）

- **负载因子默认 `0.75`**（16 个格装满 12 个就提前 2 倍扩容，在空间浪费与碰撞概率之间取最优折中）；
- 链表长达 **`8`** 时不会立刻转红黑树，如果数组总长还不到 **`64`** 会优先扩容而不是树化；
- 扩容或删节点后树节点降到 **`6`** 才退回链表（中间留 `7` 的缓冲防反复横跳）。


### ✨`LinkedHashMap` 有序映射与 LRU 缓存手撕实现
（继承 `HashMap` 额外维护双向链表记录插入顺序或访问顺序 `accessOrder = true`、重写 `removeEldestEntry` 几行代码实现 LRU 淘汰）

普通 `HashMap` 遍历出来的顺序是乱的；`LinkedHashMap` 在哈希表基础上给所有节点偷偷穿了一根**双向链表红线**，既保留了 $O(1)$ 查找速度，又能按“插入先后”或“最近访问先后”整齐遍历。开启按访问顺序排列后，最近查过的元素会自动挪到链表尾部，队头自然就是最久没用过的数据——**手撕算法题“实现 LRU 缓存”的底层原型就是它**。

### X `TreeMap` 红黑树有序映射与一致性哈希应用
（基于红黑树按 Key 大小自然/定制排序、$O(\log n)$ 增删查、`tailMap / ceilingEntry` 顺时针路由实现分布式一致性哈希环）

当你需要 Map 里的 Key **时刻按字母或数字大小自动排好序**，或者做“查大于等于某分数的最近邻记录”时选用 `TreeMap`。工程上最经典的妙用是用它模拟**分布式缓存一致性哈希环**（调 `ceilingEntry` 一步找到顺时针方向最近的那台服务器节点）。

### X 特殊 `Map` 与高并发 `Map` 衔接
（`WeakHashMap` 弱引用键自动防泄漏、`EnumMap` 纯数组极致性能、多线程并发读写严禁裸用 `HashMap` 衔接并发篇 `ConcurrentHashMap`）

针对特殊 Key 的定制工具：Key 全是枚举时用 `EnumMap`（内部直接用紧凑数组，比 `HashMap` 更快更省内存）；做临时本地弱缓存可用 `WeakHashMap`。**切记 `HashMap` 完全不是线程安全的**，多线程共享读写一律换用并发篇拆解过的 **`ConcurrentHashMap`**。


## 四. `Set` 去重集合体系（无重复元素的底层依托）

### ✨`HashSet`、`LinkedHashSet` 与 `TreeSet` 底层实现对比
（底层完全套壳对应 `Map`：元素作 `Key`、`Value` 统一塞虚拟静态空对象 `PRESENT`；无序去重 vs 保序去重 vs 排序去重选型）

JDK 源码最经典的“偷懒复用”：`Set` 家族自己根本没重写一套存储引擎，**`HashSet` 肚子里装的就是一个 `HashMap`**（把你要存的元素当成 Map 的 `Key`，`Value` 统一填一个毫无意义的假常量 `PRESENT`）。因此它怎么去重，完全取决于元素的 **`hashCode()` 和 `equals()`**！同理，想边去重边保留插入顺序用 `LinkedHashSet`，想边去重边按大小排序用 `TreeSet`。

### X `BitSet` 位图与 `EnumSet` 位向量集合
（基于 `long[]` 按二进制 bit 位 `0/1` 标记整数存在性、海量用户 ID 去重与状态标签极省内存方案）

如果要对**一亿个整数 ID 做去重或判存**，用 `HashSet<Integer>` 光对象头开销就要吃掉几个 G 内存直接崩掉；改用 **`BitSet`（位图）** 用 1 个二进制位（bit）代表 1 个数字在不在，一亿个数字只需约 **12 MB** 内存（与 Redis 的 `Bitmap` 签到去重思想完全相通）。


## 五. `Queue` 与 `Deque` 队列体系（排队、栈与堆结构）

### ✨`ArrayDeque` 双端队列（替代 `Stack` 与 `LinkedList` 的现代首选）
（基于循环数组 + `head/tail` 头尾指针位运算回绕、头尾进出均 $O(1)$、刷算法题做栈 `push/pop` 与普通队列 `offer/poll` 的官方首推容器）

两头都能进、两头都能出的**高性能环形数组双端队列**。老掉牙的 `java.util.Stack` 因为继承自 `Vector` 每个方法都带重锁早就不推荐用了；无论平时写业务还是刷 LeetCode 二叉树层序遍历（BFS）/ 单调栈，**统一用 `ArrayDeque` 当栈和普通队列，比 `LinkedList` 快得多且零节点额外开销**。

### ✨`PriorityQueue` 优先队列（二叉堆与 Top-K 算法核心神器）
（基于数组实现的完全二叉树小顶堆/大顶堆、入队 `siftUp` 上浮与出队 `siftDown` 下沉 $O(\log n)$、海量数据求 Top-K 与合并 K 个有序链表标配）

**“插队按优先级出站”的自动排序队列**：不管你按什么乱序把元素塞进去，每次从队头 `poll()` 拿出来的永远是当前最小（默认**小顶堆**）或最大（传逆序 `Comparator` 变**大顶堆**）的那个元素。它是刷算法题解决**“从 100 万个数据里找出前 10 大热门商品（Top-K）”**以及定时任务按最近到期时间调度的标准底层武器。


## 六. 集合工具类与高频生产避坑（日常编码防踩雷清单）

### X✨集合与数组互转及工具类大坑（`Arrays.asList` 等）
（`Arrays.asList` 返回固定大小内部类调 `add/remove` 直接抛 `UnsupportedOperationException` 且修改与原数组互相污染、`Collections.emptyList()` 与 JDK 9+ `List.of` 不可变集合规范）

新手最容易在线上炸异常的伪集合陷阱：**`Arrays.asList(...)` 返回的并不是真正的 `java.util.ArrayList`**，而是一个长度锁死的数组视图外壳——一旦往里 `add` 新元素当场报错崩溃！如果真想要可增删的列表，必须外面再包一层 `new ArrayList<>(Arrays.asList(...))`。

### X ✨集合开发高频生产避坑清单
（`subList` 强引用原大列表致 OOM、可变对象做 `HashMap` Key 改字段后彻底失联、批量装大数据未预估初始容量 `(int)(expectedSize / 0.75F + 1)`、`Collectors.toMap` 遇到重复 Key 或 `null` Value 直接抛异常崩溃）

上线前必查的四大隐蔽血泪坑：特别是用 Stream 的 **`Collectors.toMap()` 把列表转 Map 时**——第一，如果不传第三个冲突合并函数 `(v1, v2) -> v2`，一旦数据库查出两条重复 Key 直接炸 `IllegalStateException`；第二，它的底层不准 Value 为 `null`，只要有一个字段是 `null` 就当场炸空指针 `NPE`！
