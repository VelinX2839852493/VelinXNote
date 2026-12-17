---
title: Bean 作用域与多例注入问题
---
## 什么是 Bean？
**Bean**：被 Spring 容器管理的对象。
## Spring是如何管理Bean的？

Spring通过IoC容器来管理Bean，我们可以通过XML配置或者注解配置，来指导IoC容器对Bean的管 理。因为注解配置比XML配置方便很多，所以现在大多时候会使用注解配置的方式。

#### @ComponentScan
告诉 Spring 去哪些包下面寻找需要管理的类。
```
@ComponentScan("com.velinx.service")
```

用于声明扫描策略，通过它的声明，容器就知道要扫描哪些包下带有声明的 类，也可以知道哪些特定的类是被排除在外的。

#### @Component 等（哪些类需要管理）
告诉 Spring 哪些类需要注册为 Bean。
用于声明Bean，它们的作用一样，但是 语义不同。@Component用于声明通用的Bean，@Repository用于声明DAO层的Bean， @Service用于声明业务层的Bean，@Controller用于声明视图层的控制器Bean，被这些注解声明 的类就可以被容器扫描并创建。 

| 注解                | 作用         |
| ----------------- | ---------- |
| `@Component`      | 通用组件       |
| `@Repository`     | 数据访问层      |
| `@Service`        | 业务逻辑层      |
| `@Controller`     | 控制层        |
| `@RestController` | REST 接口控制层 |


#### @Autowired、@Qualifier（注入哪个对象）

.@Autowired、@Qualifier用于注入Bean，即告诉容器应该为当前属性注入哪个Bean。其中， @Autowired是按照Bean的类型进行匹配的，如果这个属性的类型具有多个Bean，就可以通过 @Qualifier指定Bean的名称，以消除歧义。

`@Autowired` 让 Spring 自动提供当前对象需要的依赖。
```java
@Autowired
private UserService userService;
```
如果一个接口存在多个实现类：
这时可以通过 `@Qualifier` 限定注入对象。
```java
@Service
class OpenAIService implements AIService {}

@Service
class DeepSeekService implements AIService {}


@Autowired
@Qualifier("deepSeekService")
private AIService aiService;
```




#### @Scope（创建多少个对象）
@Scope用于声明Bean的作用域，默认情况下Bean是单例的，即在整个容器中这个类型只有一个 实例。可以通过@Scope注解指定prototype值将其声明为多例的，也可以将Bean声明为session 级作用域、request级作用域等等，但最常用的还是默认的单例模式。 
```java

@Service
@Scope("prototype")
public class UserService {
}
```
#### @PostConstruct、@PreDestroy（初始化与销毁）

@PostConstruct、@PreDestroy用于声明Bean的生命周期。其中，被@PostConstruct修饰的方 法将在Bean实例化后被调用，@PreDestroy修饰的方法将在容器销毁前被调用

```java
@Service
public class UserService {

    @Autowired
    private UserMapper userMapper;

    @PostConstruct
    public void init() {
        System.out.println("加载缓存");
    }

    @PreDestroy
    public void destroy() {
        System.out.println("释放资源");
    }
}
```
`
#### 大致流程
```
@ComponentScan
    ↓ 去哪里找？

@Component、@Service 等
    ↓ 哪些对象需要管理？

@Scope
    ↓ 创建几个对象？

@Autowired、@Qualifier
    ↓ 需要注入哪些依赖？

@PostConstruct
    ↓ 使用之前做什么？

Bean 正常使用
    ↓

@PreDestroy
    ↓ 销毁之前做什么？

Bean 销毁
```


## 作用域

| 作用域           | 含义                     | 应用场景               |
| ------------- | ---------------------- | ------------------ |
| `singleton`   | 每个容器中，每个 Bean 定义只有一个实例 | Service、Controller |
| `prototype`   | 每次向容器获取时创建新实例          | 需要独立状态的对象          |
| `request`     | 每个 HTTP 请求一个实例         | 当前请求的上下文信息         |
| `session`     | 每个 HTTP 会话一个实例         | 用户会话信息             |
| `application` | 每个 ServletContext 一个实例 | Web 应用共享数据         |
| `websocket`   | 每个 WebSocket 会话一个实例    | 实时通信会话状态           |

#### 单例 singleton(默认)
```java

@Service
public class UserService {
}


ControllerA ──┐
              ├──→ UserService对象
ControllerB ──┘

```

#### 多例 prototype

```java

@Service
@Scope("prototype")
public class UserService {
}

第一次获取 → UserService对象1
第二次获取 → UserService对象2
第三次获取 → UserService对象3

```

#### 为什么默认采用单例？

- 减少对象重复创建和销毁的开销。
- 降低内存占用和 GC 压力。
- Controller、Service 等业务组件通常不需要保存用户状态，可以复用。

#### 单例 Bean 是否线程安全？
Spring 不保证单例 Bean 的线程安全。
不同用户同时请求时，可能发生数据覆盖。因此业务临时数据应尽量使用方法局部变量。

```java
@Service
public class UserService {

    private String username; // 多个线程共享

    public void login(String name) {
        this.username = name;
    }
}
```


## Spring 怎么知道哪些对象需要创建？

Spring 主要通过**组件扫描和显式注册**，确定哪些对象需要交给容器管理。
## Spring 创建的对象会重复创建吗？
取决于 Bean 的作用域（Scope）。

## Spring 是什么时候创建对象的？


