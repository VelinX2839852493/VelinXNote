---
title: Stream 流式计算与 Optional
---
## Stream

### 惰性求值

```java
List<Integer> list = Arrays.asList(1, 2, 3, 4, 5);

list.stream()
    .filter(i -> {
        System.out.println(i);
        return i > 2;
    });
```

Stream 的操作分成两类。

#### 中间操作

```java
filter()
map()
sorted()
distinct()
```

#### 终止操作

```java
collect()
forEach()
count()
reduce()
```


执行终止操作时，才会触发流的实际处理。






































