---
title: Spring Boot 概述
icon: bolt
tag:
  - Java 框架
  - Spring Boot
---

## 一. 设计理念与核心启动流程（怎么做到开箱即用）

### X Spring Boot 核心设计思想
（约定优于配置、起步依赖 `spring-boot-starter` 依赖仲裁机制）

### X 核心组合注解拆解
（`@SpringBootApplication` = `@SpringBootConfiguration` + `@EnableAutoConfiguration` + `@ComponentScan`）

### X `SpringApplication.run()` 完整启动生命周期
（环境准备、上下文创建、自动装配加载、刷新容器、触发 `ApplicationRunner` / `CommandLineRunner`）


## 二. 自动装配（AutoConfiguration）底层原理（核心源码）

### X 自动装配加载链路
（`@EnableAutoConfiguration` → `@Import(AutoConfigurationImportSelector.class)` 筛选与去重）

### X 配置文件演进
（Spring Boot 2.7 之前 `META-INF/spring.factories` 到 2.7/3.x `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` 的演进）

### X 按需装配机制
（各类 `@ConditionalOnClass`、`@ConditionalOnBean`、`@ConditionalOnMissingBean`、`@ConditionalOnProperty` 协同生效原理）


## 三. 自定义 Starter 规范与配置绑定（组件封装能力）

### X 自定义 Starter 标准工程结构
（`autoconfigure` 模块与 `starter` 空壳模块的职责分离、官方与第三方 Starter 命名规范）

### X 类型安全配置绑定
（`@ConfigurationProperties` 与 `@Value` 对比、配置元数据提示生成 `spring-configuration-metadata.json`）


## 四. 外部化配置与多环境隔离（配置管理体系）

### X 外部化配置加载优先级
（命令行参数、系统环境变量、外部 `application.yml`、包内配置文件的覆盖顺序）

### X 多环境隔离与敏感配置保护
（`@Profile` 激活机制、`application-{profile}.yml` 拆分、数据库密码等敏感信息加密如 Jasypt 思路）


## 五. 内嵌 Web 容器与任务调度（运行时托管）

### X 内嵌 Web 容器原理
（内嵌 Tomcat 创建与启动源码、切换 Undertow 提升高并发吞吐与调优核心参数）

### X 异步执行与定时任务
（`@Async` 必须配合自定义线程池隔离防默认 `SimpleAsyncTaskExecutor` 无限建线程 OOM、`@Scheduled` 单线程串行阻塞避坑）


## 六. 生产监控与优雅停机（线上运维保障）

### X Spring Boot Actuator 监控体系
（核心端点暴露与安全鉴权、`/actuator/health` 对接 K8s 存活/就绪探针、`/actuator/prometheus` 采集指标）

### X 优雅停机（Graceful Shutdown）
（开启 `server.shutdown=graceful`、发版/缩容时拒绝新流量并等待存量 HTTP 请求与异步线程池安全收尾）
