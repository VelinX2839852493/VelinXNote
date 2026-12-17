---
title: elasticsearch(ES)
icon: magnifying-glass
tag:
  - 数据库
---
**ES 通常指 Elasticsearch**，一个分布式搜索和数据分析引擎。
简单理解为**专门用来做搜索的数据库**

## 一. ES 基础（什么时候用 Elasticsearch）

### Elasticsearch 的应用场景与 MySQL 的分工

### 索引、文档与字段（Index / Document / Field）

## 二. 索引设计（数据怎么存、怎么搜）

### Mapping 与字段类型（text vs keyword）

### ✨ [分词器与倒排索引（如何从关键词找到文档）](./analyzer-inverted-index.md)
核心是**倒排索引（Inverted Index）**。

### 文档增删改查与批量写入（Bulk）

## 三. 查询与排序（怎样找到最相关的结果）

### ✨ Query DSL 入门（match vs term）

### 组合查询（must / should / filter / must_not）

### 相关性评分（BM25）、排序与高亮

### 分页与深分页问题（from + size / search_after）

## 四. 聚合分析（如何统计搜索结果）

### 分桶聚合（按品牌、价格区间分组）

### 指标聚合（统计商品数量与平均价格）

## 五. 分布式架构（数据如何分布在多台机器上）

### 集群、节点、主分片与副本分片

### ✨ 文档写入与近实时搜索（为什么刚写入的数据搜不到）

### 分布式查询流程（Query 阶段与 Fetch 阶段）

## 六. 项目实战（实现商品搜索）

### Spring Boot 接入 Elasticsearch

### ✨ MySQL 与 ES 的数据同步及一致性问题

### 索引重建与别名切换（Reindex / Alias）

### 慢查询排查与性能优化
