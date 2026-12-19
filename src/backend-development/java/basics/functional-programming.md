---
title: JDK 8 函数式编程
---
## Lambda


(参数列表) -> { 方法体 }

(a, b) -> { return a + b; }

#### 常见写法
```java
// 无参数，无返回值
() -> System.out.println("Hello")

// 一个参数
x -> System.out.println(x)

// 两个参数，有返回值
(a, b) -> a + b

// 多行逻辑
(a, b) -> {
    int result = a + b;
    return result;
}

// 显式声明参数类型
(int a, int b) -> a + b
```


#### Lambda 的本质是什么？


**Java 中的 Lambda 表达式需要一个函数式接口作为目标类型。**


```java
//定义一个接口
@FunctionalInterface
public interface Calculator {

    int calculate(int a, int b);

}

//没用Lamba
Calculator calculator = new Calculator() {
    @Override
    public int calculate(int a, int b) {
        return a + b;
    }
};

//使用 Lambda：

Calculator calculator = (a, b) -> a + b;


//调用：
int result = calculator.calculate(10, 20);

System.out.println(result); // 30

```



















