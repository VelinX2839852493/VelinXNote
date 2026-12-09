---
title: mysql
icon: table-list
tag:
  - 数据库
---

## 1. MySQL 基础与 SQL 体系（怎么定义与操作数据）

- MySQL 定位与 SQL 分类（DDL / DML / DQL / DCL / TCL）
    
- 一条 SQL 的逻辑执行顺序
    
- 核心数据类型、字符集（`utf8mb4`）与排序规则
    
- 核心查询语法（JOIN 连接查询、子查询、分组聚合、窗口函数）
    
- 视图、触发器、存储过程与外键的工程取舍
    
- 预编译（PreparedStatement）与防 SQL 注入
    

## 2. 逻辑架构与存储引擎（一条 SQL 是怎么跑完的）

- Server 层与存储引擎层架构（连接器、分析器、优化器、执行器）
    
- 一条查询 / 更新 SQL 的完整执行链路
    
- 主流存储引擎对比（InnoDB vs MyISAM vs Memory）
    
- InnoDB 内存结构（Buffer Pool 与改良版 LRU、Change Buffer、自适应哈希、Log Buffer）
    
- InnoDB 磁盘物理结构（表空间、段、区、16KB 数据页、行格式与行溢出）
    

## 3. InnoDB 索引机制（怎么做到千万级毫秒查询）

- 索引底层数据结构对比（B+ 树 vs B 树 vs 哈希 vs 红黑树）
    
- 聚簇索引与二级索引（回表机制）
    
- 联合索引与最左前缀原则
    
- 索引优化特性（覆盖索引、索引下推 ICP、前缀索引、函数索引与倒序索引）
    
- B+ 树页分裂、页合并与主键选型
    
- 索引失效的典型场景与建索引原则
    

## 4. 事务、锁与并发控制（高并发下怎么不乱套）

- 事务 ACID 特性与 InnoDB 底层实现依托
    
- 并发读写问题（脏读、不可重复读、幻读）
    
- 四大事务隔离级别（重点：RC 与 RR 的差异与选型）
    
- MVCC 多版本并发控制（隐藏字段、Undo Log 版本链、Read View 快照读）
    
- MySQL 锁机制全景（全局锁、表级锁、MDL 元数据锁、意向锁、行级锁）
    
- InnoDB 行锁算法与加锁规则（记录锁、间隙锁 Gap Lock、临键锁 Next-Key Lock）
    
- 死锁产生条件、自动检测与排查处理
    

## 5. 日志系统与崩溃恢复（怎么保证断电不丢、主从一致）

- Redo Log（重做日志、WAL 预写日志与 Checkpoint 刷盘）
    
- Doublewrite Buffer（双写缓冲与防页断裂机制）
    
- Undo Log（回滚日志与 Purge 清理机制）
    
- Binlog（归档日志的三种格式：Statement / Row / Mixed）
    
- 两阶段提交（2PC）保证 Redo Log 与 Binlog 一致性
    
- 崩溃恢复完整流程与慢查询日志 / 错误日志
    

## 6. 高可用与分布式扩展（单机挂了或扛不住怎么办）

- MySQL 主从复制原理（三大线程与异步 / 半同步 / 组复制 MGR）
    
- 主从复制延迟的原因与治理方案
    
- 读写分离与高可用故障切换（MHA / Orchestrator / ProxySQL / InnoDB Cluster）
    
- 分库分表策略（垂直拆分、水平拆分与分片路由算法）
    
- 分库分表后的分布式难题（分布式 ID、跨库 JOIN、深分页、分布式事务）
    

## 7. 性能调优与线上实战（线上排障与架构设计）

- 执行计划分析（`EXPLAIN` 核心字段与优化器成本模型）
    
- 高频 SQL 调优实战（深分页、`COUNT(*)` 原理、`ORDER BY` 排序、JOIN 底层算法）
    
- 线上典型抖动与故障排查（大事务与长事务、MDL 锁阻塞、刷脏页抖动、数据空洞与空间碎片）
    
- 在线改表与高危 DDL 治理（Online DDL、pt-osc / gh-ost）
    
- 客户端连接池调优与账号权限安全
    
- 库表设计规范、范式权衡与冷热数据归档
    
- 数据备份与容灾恢复（mysqldump、XtraBackup 热备、基于 Binlog 的 PITR 恢复）
    
- 数据库选型对比（MySQL vs PostgreSQL vs TiDB）