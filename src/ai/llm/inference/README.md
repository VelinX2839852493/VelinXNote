---
title: 推理
order: 2
---

## 1. 模型推理 Inference（一次请求如何生成多个 Token）

### Chat Template（如何把多轮消息拼成模型输入）

### ✨ 预填充与逐步解码（KV Cache 缓存了什么）

### KV Cache（哪些计算可以复用，缓存如何随上下文增长）

### 采样策略（Temperature、Top-K 与 Top-P）

### 停止条件与流式解码（EOS、长度上限与文本输出）

## 2. 推理能力 Reasoning（如何解决复杂问题）

### 思维链与长链推理（Chain of Thought / Long CoT）

### 推理强化学习（Reasoning RL）与可验证奖励

### 过程奖励模型与结果奖励模型（PRM / ORM）

### 思考模式与思考预算（Thinking Mode / Thinking Budget）

### 测试时扩展（Test-Time Scaling 如何分配额外计算）

### 自洽性（Self-Consistency 如何汇总多次采样结果）

### 候选答案的搜索、验证与选择

推理强化学习在后训练阶段更新权重。模型上线后，也可以固定权重，通过延长生成、多次采样或验证候选答案来增加求解时的计算量。
