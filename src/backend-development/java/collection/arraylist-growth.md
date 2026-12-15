---
title: ArrayList（数组） 底层源码与动态扩容机制
icon: list
tag:
  - Java
  - 集合框架
---
### ArrayList 和 Array（数组）的区别？

`ArrayList` 内部基于动态数组实现，比 `Array`（静态数组）

- **Array（数组）**：Java 原生支持的数据结构，使用 `[]` 声明。
- **ArrayList（动态数组）**：Java 集合框架提供的一个类，底层使用 `Object[]` 实现。

Java 使用 `[]` 表示数组类型。
以下这些都属于 Array（数组）：

```java
int[] numbers = new int[10];
String[] names = new String[10];
double[] prices = new double[10];
Object[] objects = new Object[10];
```


| 对比项  | Array（数组）        | ArrayList                  |
| ---- | ---------------- | -------------------------- |
| 底层结构 | 数组               | `Object[]` 数组              |
| 长度   | 创建后固定            | 支持动态扩容                     |
| 存储类型 | 基本类型、引用类型        | 引用类型，基本类型需要装箱              |
| 泛型   | 不支持泛型参数          | 支持泛型                       |
| 获取长度 | `arr.length`     | `list.size()`              |
| 访问元素 | `arr[i]`         | `list.get(i)`              |
| 修改元素 | `arr[i] = value` | `list.set(i, value)`       |
| 增删元素 | 需要手动处理           | 封装了 `add()`、`remove()` 等方法 |
| 内存开销 | 通常较小             | 存在对象、预留容量及可能的装箱开销          |
| 随机访问 | O(1)             | O(1)                       |


## 底层实现

```java
private static final int DEFAULT_CAPACITY = 10;

transient Object[] elementData;

private int size;
```

### 创建 ArrayList 时


```java

private static final Object[] DEFAULTCAPACITY_EMPTY_ELEMENTDATA = {};

public ArrayList() {
    this.elementData = DEFAULTCAPACITY_EMPTY_ELEMENTDATA;
}

ArrayList<String> list = new ArrayList<>();
```


第一次添加元素时，才会将容量扩展到 10。
这种设计叫作**延迟初始化（Lazy Initialization）**


### `add()` 添加元素源码。

尾部追加无需移动已有元素，时间复杂度为**均摊 O(1)**，触发扩容时为 O(n)。
**ArrayList 头部和中间插入效率较低的原因，就是需要移动后续元素，最坏时间复杂度为 O(n)。**

```java

public boolean add(E e) {
    modCount++;
    add(e, elementData, size);
    return true;
}

private void add(E e, Object[] elementData, int s) {
    if (s == elementData.length)
        elementData = grow();

    elementData[s] = e;
    size = s + 1;
}
```

```java
list.add("A");     // 尾部追加
list.add(1, "B");  // 指定位置插入
```


### `grow()` 扩容机制与 1.5 倍计算原理
- **无参构造首次扩容**：创建一个容量至少为 10 的数组。
- **正常扩容**：计算新容量，通过 `Arrays.copyOf()` 复制原数组并替换引用。

```java
int newCapacity = oldCapacity + (oldCapacity >> 1);
```


`>> 1`表示二进制右移一位，对于非负整数相当于除以 2 并向下取整。


扩容属于**浅拷贝**，只复制数组中的对象引用，不会重新创建元素对象。旧数组失去所有强引用后即可被 GC 回收。


### `get()`、`set()` 查询与修改


|方法|操作|合法下标|时间复杂度|
|---|---|---|---|
|`get(index)`|查询|`[0, size)`|O(1)|
|`set(index, e)`|替换|`[0, size)`|O(1)|
|`add(index, e)`|插入|`[0, size]`|最坏 O(n)|

### `remove()` 删除与内存回收


头部和中间删除需要移动后续元素，最坏时间复杂度为 O(n)，尾部删除为 O(1)。

#### 为什么删除后要将末尾赋值为 null？

如果只减少 size，原末尾位置仍然可能持有对象的`强引用`，导致已经不再使用的对象无法被 GC 回收。
**赋值为 null 是为了解除无用的强引用，避免内存泄漏。**



#### 删除后会自动缩容吗？

不会，避免频繁增删导致反复扩容和缩容。


