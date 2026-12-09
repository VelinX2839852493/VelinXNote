---
title: redis基础认知
icon: memory
tag:
  - 数据库
---

redis（**RE**mote **DI**ctionary **S**erver）是一个基于 C 语言开发的开源 NoSQL 数据库。

最大的使用场景是作为后端到数据库之间的**缓存**。

## 1. Redis 数据类型（能存什么结构）

- [5 大基础数据类型](./data-type/redis.md)
    
- 4 大进阶数据类型
    
- 核心底层数据结构
    
- 扩展模块数据结构（如 RedisBloom 布隆过滤器）
    

## 2. 持久化机制（防止断电丢数据）

- RDB（内存快照）
    
- AOF（追加写日志）
    
- 混合持久化
    
- 持久化运维隐患（`fork` 与 COW）
    

## 3. 高可用与集群（防止单机挂掉或内存不够）

- 主从复制
    
- 哨兵模式
    
- 切片集群（Redis Cluster）
    
- 数据迁移与在线扩容
    

## 4. 内存管理（内存满了怎么办）

- 过期删除策略
    
- 内存淘汰策略
    
- LRU 与 LFU 差异
    
- 内存碎片治理
    
- 客户端缓冲区管理
    

## 5. 高性能与进阶特性

- 高性能核心原因
    
- 线程模型
    
- RESP 通信协议
    
- Pipeline（管道）
    
- Lua 脚本与 Redis Functions
    
- Redis 事务
    
- 发布订阅（Pub/Sub）
    
- 客户端选型与连接池（Jedis / Lettuce / Redisson）
    

## 6. 实战会遇到的问题

- 选型对比（Redis vs 本地缓存 vs Memcached）
    
- 缓存预热
    
- 缓存三大问题（穿透、击穿、雪崩）
    
- 双写一致性
    
- 分布式锁
    
- 大 Key 与热 Key
    
- 生产高危操作与慢查询排查
    
- ACL 权限安全与核心监控指标
    
- 高频业务场景设计
