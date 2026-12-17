---
title: Spring Framework 概述
icon: leaf
tag:
  - Java 框架
  - Spring
---

## 一. 核心容器与 IoC / DI（对象怎么创建、管理与注入）

### ✨ [IoC（控制反转）与 DI（依赖注入）核心思想](./ioc-di.md)
（解耦机制、构造器 / Setter / 字段注入对比、`@Autowired` vs `@Resource`）

| **概念**          | **定位层级** | **核心职责**                                                                                      |
| --------------- | -------- | --------------------------------------------------------------------------------------------- |
| **DIP（依赖倒置原则）** | 面向对象设计原则 | 规定**高层模块与低层模块都应依赖抽象**（接口），而非具体实现。                                                             |
| **IoC（控制反转）**   | 架构设计思想   | 规定控制权的流向——由外部容器统一管理组件依赖关系。**原本对象由自己 `new`，现在交给 Spring 创建和管理。**                                |
| **DI（依赖注入）**    | 具体落地手段   | 容器在运行期通过反射（构造器、Setter、字段）将依赖实例动态传入目标对象（另一种较早期的 IoC 实现是依赖查找 DL，如 JNDI）。**Spring 将你需要的对象提供给你。** |



###  ✨ [IoC 容器体系](./ioc-container.md)
（`BeanFactory` 顶层接口与 `ApplicationContext` 高级容器差异、`BeanDefinition` 元数据模型）

Spring 最核心的基础设施。**IoC 容器体系就是 Spring 中负责创建、存储、管理对象的那一整套机制

Spring主要提供了两种类型的容器：
`BeanFactory`和`ApplicationContext`。

```
Spring IoC 容器（ApplicationContext）
│
├── BeanDefinition（记录对象的创建信息）
│
├── BeanFactory（负责创建、获取、管理Bean）
│
├── Bean（实际管理的对象）
│     ├── UserController
│     ├── UserService
│     ├── UserMapper
│     └── OrderService
│
├── DI（依赖注入）
├── Bean 生命周期管理
└── Bean 作用域管理
```


```
BeanFactory
    ↓ 功能扩展
ApplicationContext
    ↓ 具体实现
AnnotationConfigApplicationContext
ClassPathXmlApplicationContext
```

### ✨ [Bean 作用域与多例注入问题](./bean-scope.md)
（`Singleton`、`Prototype`、Web 作用域、多例 Bean 注入单例的解决方案）

**Bean**：被 Spring 容器管理的对象。
**Spring 不保证单例 Bean 的线程安全。**

| 作用域           | 含义                     | 应用场景               |
| ------------- | ---------------------- | ------------------ |
| `singleton`   | 每个容器中，每个 Bean 定义只有一个实例 | Service、Controller |
| `prototype`   | 每次向容器获取时创建新实例          | 需要独立状态的对象          |
| `request`     | 每个 HTTP 请求一个实例         | 当前请求的上下文信息         |
| `session`     | 每个 HTTP 会话一个实例         | 用户会话信息             |
| `application` | 每个 ServletContext 一个实例 | Web 应用共享数据         |
| `websocket`   | 每个 WebSocket 会话一个实例    | 实时通信会话状态           |

### X 配置模式与条件装配
（`@Configuration` 的 Full 与 Lite 模式、`@Conditional` 系列条件注解）






## 二. Bean 生命周期与循环依赖（对象全链路管控）

### X ✨ [Spring Bean 完整生命周期](./bean-lifecycle.md)
（实例化 → 属性赋值 → `Aware` 感知接口 → `BeanPostProcessor` 前置/后置处理 → 初始化 → 使用 → 销毁）

Bean从生成到销毁的全过程。





### X ✨ [循环依赖与三级缓存破局(两个对象互相依赖怎么办？)](./circular-dependency.md)
（`singletonObjects` / `earlySingletonObjects` / `singletonFactories` 源码逻辑、为何需要第三级缓存、构造器循环依赖限制）

Spring 主要通过**三级缓存和提前暴露对象引用**来解决部分单例 Bean 的循环依赖问题。







## 三. Spring AOP 面向切面编程
（通用逻辑怎么无侵入织入）

### ✨ [AOP 核心概念与术语](./aop-concepts.md)
（切面 Aspect、连接点 JoinPoint、切点 Pointcut、通知 Advice、织入 Weaving）

AOP（Aspect Oriented Programming）是面向切面编程，它是一种编程思想，是面向对象编程（OOP）

说白了就是一个代理，**给符合条件的 Bean 装上相同的增强逻辑**

- **切面（Aspect）**：要增加什么功能。
- **切点（Pointcut）**：给哪些方法增加功能。
- **通知（Advice）**：什么时候执行这些功能。
- **代理（Proxy）**：负责真正执行增强逻辑。





### X ✨ [AOP 底层动态代理机制（JDK vs CGLIB）](./aop-dynamic-proxy.md)
（JDK 动态代理基于接口 vs CGLIB 基于子类字节码增强、代理对象生成时机）

|对比项|JDK 动态代理|CGLIB|
|---|---|---|
|创建代理对象|较快|较慢|
|调用代理方法|较慢|较快|
### X 通知类型与多切面执行顺序
（`@Around` / `@Before` / `@After` / `@AfterReturning` / `@AfterThrowing` 流转顺序、`@Order` 优先级控制）

### X Spring AOP 代理失效的典型场景
（同类内部方法自调用、`private` / `final` / `static` 方法、未被 Spring 容器托管的对象）


## 四. Spring 事务管理与数据访问整合
（数据一致性保障）

### X ✨ Spring 事务抽象与实现方式
（`PlatformTransactionManager`、编程式事务 `TransactionTemplate` vs 声明式 `@Transactional`）

### X  ✨七大事务传播行为
（`REQUIRED`、`REQUIRES_NEW`、`NESTED`、`SUPPORTS` 等核心机制与嵌套事务保存点原理）

### X 事务核心属性配置
（隔离级别、`timeout` 超时、`readOnly` 只读优化、`rollbackFor` 异常回滚边界）

### X `@Transactional` 声明式事务失效的十大高频坑点
（同类自调用、异常被 `try-catch` 吞掉、受检异常未指定 `rollbackFor`、非 `public` 方法、多线程异步调用、存储引擎不支持）

### X Spring 整合 MyBatis / JDBC 底层原理
（`MapperScannerConfigurer` 代理注册、`SqlSessionTemplate` 借助 `ThreadLocal` 绑定事务连接）


## 五. 核心扩展机制与设计模式
（源码级扩展）

### X Spring 核心扩展点全景
（`BeanFactoryPostProcessor`、`BeanPostProcessor`、`InitializingBean`、`FactoryBean` 与 `BeanFactory` 区别）

### X Spring 事件驱动模型
（`ApplicationEvent`、`ApplicationListener`、`@EventListener` 异步化与 `@TransactionalEventListener` 事务提交后触发）

### X Spring 缓存抽象
（`@Cacheable` / `@CachePut` / `@CacheEvict` 原理与缓存穿透/并发避坑）

### X Spring 源码中的经典设计模式
（工厂模式、单例模式、动态代理模式、模板方法模式、观察者模式、适配器模式）
