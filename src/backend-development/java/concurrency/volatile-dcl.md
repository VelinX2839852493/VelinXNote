---
title: volatile 关键字底层原理与 DCL 核心案例
icon: lock
tag:
  - Java
  - 并发编程
---
## DCL 双重检查锁案例

防止的是**多个线程同时创建实例**。

- 第一次 `if`：已有实例时避免加锁。
- `synchronized`：防止多个线程同时创建实例。
- 第二次 `if`：防止等待锁的线程获得锁后重复创建实例。
- `volatile`：保证其他线程能看到完整初始化的实例。

```java
public class Singleton {

    private static volatile Singleton instance;

    private Singleton() {}

    public static Singleton getInstance() {

        if (instance == null) {              // 第一次检查

            synchronized (Singleton.class) {

                if (instance == null) {      // 第二次检查
                    instance = new Singleton();
                }

            }
        }

        return instance;
    }
}
```




