---
title: HashMap 核心 put 流程、树化阈值与 2 倍扩容
icon: sitemap
tag:
  - Java
  - 集合框架
---
| 方法          | 作用       | 解决的问题         |
| ----------- | -------- | ------------- |
| `hash()`    | 哈希扰动     | 如何计算 Key 的哈希值 |
| `putVal()`  | 插入或更新键值对 | 数据怎么存进去       |
| `getNode()` | 查询节点     | 数据怎么找出来       |

```java

// 默认初始容量 16
static final int DEFAULT_INITIAL_CAPACITY = 1 << 4;

// 默认负载因子
static final float DEFAULT_LOAD_FACTOR = 0.75f;

// 树化阈值
static final int TREEIFY_THRESHOLD = 8;

// 退化阈值
static final int UNTREEIFY_THRESHOLD = 6;

// 最小树化容量
static final int MIN_TREEIFY_CAPACITY = 64;

// 底层数组
transient Node<K,V>[] table;

// 实际键值对数量
transient int size;

// 扩容阈值
int threshold;

// 负载因子
final float loadFactor;
```

扩容阈值的计算公式为：
```java
threshold = (int) (capacity * loadFactor);
```
**size 统计的是整个 HashMap 中的键值对数量，包括链表和红黑树中的节点，并非已经占用了多少个数组位置。**

## put()

```
                put(key, value)
                       │
                       ▼
                  计算扰动hash
                       │
                       ▼
                数组是否初始化？
                  /         \
                否           是
                ↓            │
             resize()        │
                └─────┬──────┘
                      ▼
              (n - 1) & hash
                      │
                      ▼
                  桶是否为空？
                  /         \
                是           否
                ↓            ↓
             直接插入    判断Key是否相同
                          /         \
                        是           否
                        ↓            ↓
                     覆盖旧值     判断数据结构
                     直接返回      /        \
                               链表        红黑树
                                ↓            ↓
                           遍历查找      树中查找
                                │            │
                         存在则覆盖，不存在则插入
                                │
                         链表尾插后判断树化
                                │
                                ▼
                         新增节点 size++
                                │
                                ▼
                         size > threshold？
                           /          \
                         是            否
                         ↓             ↓
                      resize()        结束
```


## 扩容 `resize()`

默认容量为 16，负载因子为 0.75。

```java
threshold = capacity × loadFactor;

if (++size > threshold)
    resize();
```
### 为什么不等数组装满再扩容？
因为 HashMap 存在哈希冲突。

### 为什么是 2 倍扩容？

```java
newCap = oldCap << 1;
```
左移一位相当于乘以 2。



## 树化 `treeifyBin()`

### 为什么还要求数组容量达到 64？

```
链表长度触发树化判断
           │
           ▼
    数组容量是否 ≥ 64？
       /          \
      否           是
      ↓            ↓
    优先扩容      转为红黑树
```

### 为什么树化阈值选择 8？

红黑树节点占用的内存更多。

正常情况下长度达到 8 的链表非常少见。

### 为什么退化阈值为 6？

**当扩容导致红黑树被拆分后，如果某组节点数量小于等于 6，则将其退化为链表，以降低维护红黑树的额外开销。**

**注意：市面上教程几乎都是错的，他们表示的大于8红黑树，小于6链表的表述是不对的。**


```
树化阈值      8
缓冲区        7
退化阈值      6
```

## **退化判定（Untreeify）**

### HashMap 红黑树退化的两种判定方式

**阈值 6 只用于扩容拆分时的退化判断，普通删除完全不看这个阈值。**

- **数量判定**：扩容拆分时，根据实际节点数量是否 ≤ 6 判断。
- **结构判定**：普通删除时，根据红黑树的局部节点结构判断。


### 扩容时退化：直接判断节点数量

```
         原红黑树（12个节点）
                 │
           扩容拆分
           /         \
          ↓           ↓
    低位组（5个）   高位组（7个）
          ↓           ↓
       转为链表      保留红黑树
```


### 普通 remove() 删除时：判断树的结构


它判断三个条件：

- 根节点没有右孩子。
- 根节点没有左孩子。
- 根节点的左孩子没有左孩子。

**满足其中任意一个条件，就会触发退化。**













