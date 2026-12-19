---
title: Spring MVC 概述
icon: route
tag:
  - Java 框架
  - Spring MVC
---
**Spring MVC 是 Spring 提供的 Web 开发框架，主要负责接收 HTTP 请求和返回响应。**

## 一. 核心架构与组件全景（Web 请求路由引擎）

### X Spring MVC 设计定位与核心组件
（`DispatcherServlet` 前端控制器、`HandlerMapping`、`HandlerAdapter`、`ViewResolver`、`HandlerExceptionResolver`）

### X 消息转换器机制
（`HttpMessageConverter` 底层原理、Jackson JSON 序列化与反序列化定制）


## 二. HTTP 请求完整执行链路（一条请求怎么跑完）

### X 从请求进入 `DispatcherServlet` 到响应返回的全流程
（映射查找 → 适配器调用 → 参数解析 → Controller 执行 → 返回值处理）

### X 参数绑定与自定义解析器
（`@RequestParam`、`@PathVariable`、`@RequestBody` 原理、自定义 `HandlerMethodArgumentResolver` 注入当前登录用户）


## 三. 请求过滤、拦截与跨域治理（流量入口管控）

### X 过滤器（`Filter`）vs 拦截器（`Interceptor`）vs AOP 切面
（归属 Servlet 还是 Spring 容器、触发时机、执行先后顺序与工程选型）

### X 跨域（CORS）治理与预检陷阱
（`@CrossOrigin`、`WebMvcConfigurer` 与 `CorsFilter` 配置差异、登录拦截器误拦 `OPTIONS` 预检请求导致 401 避坑）


## 四. 参数校验与全局异常处理（接口健壮性规范）

### X 声明式参数校验
（Bean Validation 注解、`@Valid` vs `@Validated`、分组校验与嵌套对象校验）

### X 全局统一异常处理
（`@RestControllerAdvice` + `@ExceptionHandler` 统一响应结构包装与异常分级兜底）


## 五. 文件传输与异步 Web 处理

### X 文件上传与下载
（`MultipartResolver` 配置、大文件流式传输与内存溢出防范）

### X Servlet 异步请求处理
（`Callable`、`DeferredResult` 与长轮询场景应用）
