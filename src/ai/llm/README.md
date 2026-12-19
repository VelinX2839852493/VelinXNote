---
title: LLM
icon: wand-magic-sparkles
---

建议先看 [MiniMind](./minimind/README.md)。

LLM（large language model）大语言模型
因此他的输出主要是文字

**先看一次预测，再看模型如何学会预测，最后看它怎样持续回答问题。**

- **[基础](./basics/README.md)**讲一次前向传播和一次参数更新。文本经过分词、嵌入、注意力、前馈网络和输出层，得到词表分数。训练时用目标 Token 计算损失，再反向传播并更新参数。
- **[推理](./inference/README.md)**讲如何使用训练好的权重。模型从词表分数中选出下一个 Token，反复生成直到停止。复杂问题还可以用多次采样、搜索和验证来改进答案。
- **[部署](./deployment/README.md)**讲如何让多个请求共享计算资源。推理引擎加载权重、调度请求、管理缓存，再通过 API 返回结果。

**应用层衔接**：调用方通过 Prompt 提供任务指令，用 RAG 补充检索到的资料。[Agent](../agent/README.md) 可以结合记忆（Memory）管理上下文，通过 Function Calling 请求工具调用，通过 MCP 接入工具与资源，并与其他 Agent 协作（Multi-Agent）。

---

**贯穿实践 · [MiniMind 源码实战](./minimind/README.md)**

- 准备训练数据与训练分词器
- ✨ 跟踪一次前向传播（观察每一层的张量形状）
- 运行预训练与监督微调，对比同一提示词下的回答
