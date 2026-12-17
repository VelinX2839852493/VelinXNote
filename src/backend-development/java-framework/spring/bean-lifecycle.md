---
title: Spring Bean 完整生命周期
---
## 生命周期流程

```
注册 BeanDefinition（创建说明书）
          ↓
① 实例化
   调用构造方法创建对象
          ↓
② 依赖注入
   @Autowired、@Resource
          ↓
③ Aware 接口回调
   BeanNameAware
   BeanFactoryAware
   ApplicationContextAware
          ↓
④ BeanPostProcessor 前置处理
   postProcessBeforeInitialization()
   包含 @PostConstruct 的执行
          ↓
⑤ 初始化方法
   InitializingBean.afterPropertiesSet()
   自定义 init-method
          ↓
⑥ BeanPostProcessor 后置处理
   postProcessAfterInitialization()
   例如创建 AOP 代理
          ↓
⑦ Bean 生存期（正常使用）
          ↓
⑧ Bean 销毁
   @PreDestroy
   DisposableBean.destroy()
   自定义 destroy-method
```




#### `Aware` **感知**。

Spring 创建了一个 Bean，但这个 Bean 默认并不知道自己在 Spring 容器中叫什么名字、由哪个容器管理。
如果它想知道这些信息，就可以实现对应的 Aware 接口，Spring 会主动调用接口中的方法，把信息传给它。

| 接口                        | 作用                    |
| ------------------------- | --------------------- |
| `BeanNameAware`           | 告诉 Bean 自己在容器中叫什么名字   |
| `BeanFactoryAware`        | 把管理它的 BeanFactory 交给它 |
| `ApplicationContextAware` | 把 Spring 容器上下文交给它     |

```java
@Service
public class UserService implements BeanNameAware {

    @Override
    public void setBeanName(String name) {
        System.out.println("我的名字是：" + name);
    }
}
```

#### BeanPostProcessor 


Spring 创建 Bean 的过程中，允许你在初始化前后插入自己的处理逻辑。


```java
@Component
public class MyProcessor implements BeanPostProcessor {

    @Override
    public Object postProcessBeforeInitialization(
            Object bean, String beanName) {

        System.out.println(beanName + "准备初始化");

        return bean;
    }

    @Override
    public Object postProcessAfterInitialization(
            Object bean, String beanName) {

        System.out.println(beanName + "初始化完成");

        return bean;
    }
}
```


希望 UserService 创建完成、依赖注入完成之后，自动从数据库加载一些缓存。
Spring 会自动调用 `init()`，不需要你手动执行。
```java
@Service
public class UserService {

    @Autowired
    private UserMapper userMapper;

    @PostConstruct
    public void init() {
        userMapper.loadCache();
    }
}
```


#### 初始化方法

此时**对象已经创建完成**，依赖也已经注入，Spring 开始执行你提前定义好的初始化逻辑。

Spring 提供了三种常见的初始化方式。


| 方式                 | 怎么使用                           | 实际执行阶段 |
| ------------------ | ------------------------------ | ------ |
| `@PostConstruct`   | 在方法上添加注解                       | 前置处理器  |
| `InitializingBean` | 实现接口，重写 `afterPropertiesSet()` | 初始化方法  |
| `init-method`      | 在配置中指定初始化方法                    | 初始化方法  |

```java
public class UserService implements InitializingBean {

    @PostConstruct
    public void init() {
        System.out.println("初始化方式1");
    }

    @Override
    public void afterPropertiesSet() {
        System.out.println("初始化方式2");
    }

    public void start() {
        System.out.println("初始化方式3");
    }
}

@Bean(initMethod = "start")
public UserService userService() {
    return new UserService();
}
```

```
@PostConstruct
       ↓
afterPropertiesSet()
       ↓
自定义 initMethod()
```


#### BeanPostProcessor 后置处理
对象初始化完成后，Spring 还可以对这个对象进行最后的加工。

```java
@Override
public Object postProcessAfterInitialization(
        Object bean, String beanName) {

    if (需要代理增强(bean)) {
		// 创建代理对象
        return createProxy(bean);
    }

    return bean;
}
```



























