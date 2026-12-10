---
title: Java 基础概述
icon: code
tag:
  - Java
---

## 一. Java 语言基础与核心语法（怎么写代码、底层怎么存）

### X Java 平台特性与运行机制（跨平台原理、JDK / JRE / JVM 关系、编译与解释并存）

### X 基础语法与核心运算符（关键字、移位运算、`==` 与 `equals` 辨析、`hashCode` 契约）

### X 八大基本数据类型与包装类（字节大小、默认值、自动拆装箱、常量池缓存如 `IntegerCache`）

### X 参数传递机制（为什么 Java 只有值传递、基本类型与引用类型的传递差异）

### X 枚举（`enum`）的本质与工程应用（继承自 `Enum` 的 `final` 类、防反射与序列化破坏单例）

### X 对象序列化与反序列化（`Serializable`、`serialVersionUID`、`transient` 与现代 JSON / Protobuf 选型）


## 二. 面向对象与设计原则（怎么抽象与组织代码）

### X 面向对象三大特性（封装、继承、多态的底层实现与动态绑定）

### X 类与成员修饰符（访问权限控制、`final` / `static` 语义与初始化顺序）

### X 接口与抽象类对比（JDK 8+ 接口默认方法 / 静态方法演进与工程选型）

### X 内部类机制与隐式引用泄漏（静态内部类 vs 成员 / 局部 / 匿名内部类、`this$0` 引发的内存泄漏）

### X 深拷贝与浅拷贝（`Cloneable` 接口、对象引用复制与多层嵌套深拷贝实现）

### X 面向对象设计原则（SOLID 六大原则、组合优于继承）


## 三. 核心机制与高频 API（字符串、异常、泛型、反射、代理、SPI）

### X 字符串体系（`String` 不可变性原理、字符串常量池、`String` vs `StringBuilder` vs `StringBuffer`）

### X 异常处理体系（`Throwable`、`Error` vs `Exception`、受检与非受检异常、`try-with-resources` 自动关流）

### X 泛型机制（泛型类 / 方法 / 接口、类型擦除原理、通配符 `? extends` 与 `? super` 上下界）

### X 反射机制（`Class` 对象获取、运行时动态调用与破坏封装、反射性能开销与优化）

### X 注解与动态代理（元注解与自定义注解解析、JDK 动态代理 vs CGLIB 动态代理底层原理）

### X Java SPI 机制（`META-INF/services`、`ServiceLoader` 懒加载与框架扩展点前置）

### X 日期时间 API（旧版 `Date / SimpleDateFormat` 线程安全痛点与 JDK 8 `java.time` 体系）


## 四. I/O 流与网络编程基础（数据怎么读写与传输）

### X Java I/O 流体系（字节流 vs 字符流、节点流 vs 处理流、装饰器模式应用与缓冲流优化）

### X 文件与现代 I/O 操作（`File` 与 `NIO.2 Path / Files`、大文件分块读写与字符编码乱码排查）

### X 五大 I/O 模型（阻塞 BIO、非阻塞 NIO、I/O 多路复用、信号驱动、异步 AIO）

### X Java NIO 核心三件套（`Channel` 通道、`Buffer` 缓冲区、`Selector` 多路复用器与零拷贝 `Zero-Copy`）

### X 网络编程基础（TCP / UDP Socket 通信模型、粘包拆包问题与 Netty 框架的工程定位）


## 五. 现代 Java 特性与高频实战避坑（JDK 8 到 LTS 演进）

### X JDK 8 函数式编程（Lambda 表达式底层实现、四大核心函数式接口、方法引用）

### X Stream 流式计算与 `Optional`（中间操作与终止操作、惰性求值、优雅链式判空防 `NPE`）

### X JDK 11 ~ 21 重要 LTS 特性（`var` 局部变量推断、文本块、`Record` 记录类、密封类 `Sealed Classes`、模式匹配、`Virtual Threads` 虚拟线程入门）

### X Java 基础高频生产避坑（`BigDecimal` 精度与 `compareTo`、自动拆装箱 `NPE`、泛型擦除重载冲突、`try-catch-finally` 返回值覆盖）
