---
title: Spring Framework 概述
icon: leaf
tag:
  - Java 框架
  - Spring
---

## 一. 核心容器与 IoC / DI（对象怎么创建、管理与注入）

### X IoC（控制反转）与 DI（依赖注入）核心思想
（解耦机制、构造器 / Setter / 字段注入对比、`@Autowired` vs `@Resource`）

|**概念**|**定位层级**|**核心职责**|
|---|---|---|
|**DIP（依赖倒置原则）**|面向对象设计原则|规定高层模块与低层模块都应依赖抽象（接口），而非具体实现。|
|**IoC（控制反转）**|架构设计思想|规定控制权的流向——由外部容器统一管理组件依赖关系。|
|**DI（依赖注入）**|具体落地手段|容器在运行期通过反射（构造器、Setter、字段）将依赖实例动态传入目标对象（另一种较早期的 IoC 实现是依赖查找 DL，如 JNDI）。|



### X IoC 容器体系
（`BeanFactory` 顶层接口与 `ApplicationContext` 高级容器差异、`BeanDefinition` 元数据模型）

### X Bean 作用域与多例注入问题
（`Singleton`、`Prototype`、Web 作用域、多例 Bean 注入单例的解决方案）

### X 配置模式与条件装配
（`@Configuration` 的 Full 与 Lite 模式、`@Conditional` 系列条件注解）


## 二. Bean 生命周期与循环依赖（对象全链路管控）

### X Spring Bean 完整生命周期
（实例化 → 属性赋值 → `Aware` 感知接口 → `BeanPostProcessor` 前置/后置处理 → 初始化 → 使用 → 销毁）

### X 循环依赖与三级缓存破局
（`singletonObjects` / `earlySingletonObjects` / `singletonFactories` 源码逻辑、为何需要第三级缓存、构造器循环依赖限制）


## 三. Spring AOP 面向切面编程
（通用逻辑怎么无侵入织入）

### X AOP 核心概念与术语
（切面 Aspect、连接点 JoinPoint、切点 Pointcut、通知 Advice、织入 Weaving）

### X AOP 底层动态代理机制
（JDK 动态代理基于接口 vs CGLIB 基于子类字节码增强、代理对象生成时机）

### X 通知类型与多切面执行顺序
（`@Around` / `@Before` / `@After` / `@AfterReturning` / `@AfterThrowing` 流转顺序、`@Order` 优先级控制）

### X Spring AOP 代理失效的典型场景
（同类内部方法自调用、`private` / `final` / `static` 方法、未被 Spring 容器托管的对象）


## 四. Spring 事务管理与数据访问整合
（数据一致性保障）

### X Spring 事务抽象与实现方式
（`PlatformTransactionManager`、编程式事务 `TransactionTemplate` vs 声明式 `@Transactional`）

### X 七大事务传播行为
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
