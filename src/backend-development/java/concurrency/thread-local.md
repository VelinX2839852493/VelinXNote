---
title: ThreadLocal 底层原理与内存泄漏治理
---


| 技术                 | 作用             |
| ------------------ | -------------- |
| Thread             | 一个线程           |
| ThreadPoolExecutor | 管理和复用线程        |
| ThreadLocal        | 为每个线程保存各自的变量值  |
| synchronized       | 控制多个线程对共享资源的访问 |

## 为什么需要

**每个请求独立，但是很多地方都要使用。**
很多地方要用，所以需要全局变量，但是全局变量会出现下面的多线程问题，而局部变量确实可以解决但是太分散了。所以我需要一个方式符合便捷和多线程安全的。

全局变量问题：
两个企业同时访问系统。
**如果你使用普通全局静态变量：** 

```
public class TenantContext {

    public static String tenantId;
}
```

可能发生：

```
线程 A：设置 tenantId = 浙江医药

线程 B：设置 tenantId = 某制造企业

线程 A：读取 tenantId
```

线程 A 最后读取到的可能是某制造企业。

这就存在严重的租户数据串用风险。

## ThreadLocal解决方案

每个线程类他自带一个map
我只需要让当前的线程的**ThreadLocal 对象自身（this）** 自己作为键放入**ThreadLocalMap**中(- `ThreadLocalMap` 的类定义在 `ThreadLocal` 中，实例由 `Thread` 持有。)，值为当前的值，那么我下次只需要自己的线程就能找到值，而不同线程对象肯定不一样所以实现了隔离。


```
全局共享
├── USER   (ThreadLocal对象)
└── TENANT (ThreadLocal对象)

线程 A
└── ThreadLocalMap
    ├── USER   → 张三
    └── TENANT → 租户001

线程 B
└── ThreadLocalMap
    ├── USER   → 李四
    └── TENANT → 租户002
```


```java

public class ThreadLocal<T> {

    public void set(T value) {
        // 操作当前线程的 ThreadLocalMap
    }

    public T get() {
        // 操作当前线程的 ThreadLocalMap
    }

    static class ThreadLocalMap {
        // 真正存储数据的哈希表
    }
}
```


JDK 8 中的设计是每个 Thread 对象内部持有自己的 ThreadLocalMap。

## 为什么线程有 Map？是 Java 自带的吗？

**是的，Java 的 Thread 类源码里就有这个成员变量。**

```java
public class Thread implements Runnable {

    // 其他属性省略

    ThreadLocal.ThreadLocalMap threadLocals = null;

    ThreadLocal.ThreadLocalMap inheritableThreadLocals = null;
}
```
ThreadLocal 是 Java 提供的线程本地变量机制，用于实现线程之间的变量隔离。每个 Thread 内部都维护着一个 ThreadLocalMap，以 ThreadLocal 对象的弱引用作为 Key，以实际存储的数据作为 Value。
调用 set 和 get 时，会获取当前线程，并操作当前线程内部的 ThreadLocalMap，从而实现线程隔离。



## 主线程已经保存了租户信息，如何让线程池中的另一个线程也获取到这个信息？


```java

ThreadPoolExecutor executor = new ThreadPoolExecutor(
    5,
    10,
    60,
    TimeUnit.SECONDS,
    new ArrayBlockingQueue<>(100)
);

// ========== Tomcat 请求线程 ==========

// ① 设置当前请求的租户ID
TenantContext.set("xx公司");

// ② 获取当前请求的租户ID
String tenantId = TenantContext.get();

executor.execute(() -> {

    // ========== 线程池工作线程 ==========

    try {
        // ③ 设置工作线程的租户ID
        TenantContext.set(tenantId);

        // ④ 获取工作线程的租户ID
        String id = TenantContext.get();

        System.out.println(id);

    } finally {
        TenantContext.clear();
    }
});
```


