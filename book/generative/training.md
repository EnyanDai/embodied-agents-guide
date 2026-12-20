# 模型的预训练与后训练

桌上放着一只蓝杯和一只粉杯。用户说“拿起杯子”，助手先问“请问要拿哪一只？”如果模型已经会[续写一句话](./language.md)，还需要怎样的训练，才会在目标不明确时先追问？

## 同一句话怎样成为训练材料？

<a name="concept-3-22"></a>

**概念 3.22　预训练**　预训练用大量数据学习可以迁移到不同任务的模型参数。以 GPT 为例，训练目标直接来自原文[(Radford et al., 2018)](../references.md#r19)。读到“请把水倒进玻璃”时，原文紧接着的“杯”就是这个位置的目标词元。模型在许多这样的例子上计算预测损失，通过梯度更新参数。学到的词语关系和上下文规律可以继续用于问答、翻译等任务[(Brown et al., 2020)](../references.md#r106)。

<a name="lecture-3-22"></a>

<a name="lecture-3-22-focus"></a>

<!-- study 3.22 -->
***讲义***　[《Happy-LLM》 第 4 章 §4.2.1　Pretrain](https://datawhalechina.github.io/happy-llm/#/chapter4/第四章%20大语言模型?id=_421-pretrain)　从本节开头找出模型参数的起点，以及普通文本如何提供预测目标。

***课件***　[AIAA5032 第 12 周 · 大语言模型与人工智能安全（全 121 页）](../media/aiaa5032/week-12.pdf)　[BERT、GPT 与 T5 的预训练目标 · 第 28–32 页](../media/aiaa5032/week-12.pdf#page=28)　[定位第 28 页](../media/aiaa5032/week-12.pdf#page=28)　比较遮住句中词和预测下一个词两种任务，找到各自训练目标的来源。

***视频***　[斯坦福 CME295 第 3 讲 · 从大规模语料中学习通用能力 · 03:36–10:33](https://www.youtube.com/watch?v=S3bCDcJhz4s&t=216s)
<!-- /study -->

<a name="concept-3-23"></a>

**概念 3.23　后训练**　有了预训练模型，还可以用有针对性的示范或反馈继续训练，让模型更好地遵循指令、适应任务。这一阶段称为后训练[(Ouyang et al., 2022)](../references.md#r129)。比如要让助手遇到多只杯子时先追问，可以收集这类对话来更新模型参数。若只把对话放进当前提示，模型也可能照着追问，但这次[上下文学习](../agents/context.md)没有改动参数[(Brown et al., 2020)](../references.md#r106)。

<a name="lecture-3-23"></a>

<a name="lecture-3-23-focus"></a>

<!-- study 3.23 -->
***讲义***　[《Happy-LLM》 第 4 章 §4.2　如何训练一个 LLM](https://datawhalechina.github.io/happy-llm/#/chapter4/第四章%20大语言模型?id=_42-如何训练一个-llm)　对照图 4.1 中预训练之后的两个阶段，分别找出人类示范和偏好反馈。

***课件***　[AIAA5032 第 12 周 · 大语言模型与人工智能安全（全 121 页）](../media/aiaa5032/week-12.pdf)　[从预训练模型到对话助手 · 第 43 页](../media/aiaa5032/week-12.pdf#page=43)　用这一页看后训练的全貌，区分示范数据和人类偏好各自提供的信号。

***视频***　[斯坦福 CME295 第 4 讲 · 预训练之后的指令微调与偏好优化 · 02:23–04:09](https://www.youtube.com/watch?v=3Vaj0Oka_t4&t=143s)
<!-- /study -->

## 示范、偏好与奖励

<a name="concept-3-24"></a>

**概念 3.24　监督微调（SFT）**　监督微调用成对的输入和理想输出训练已有模型[(斯坦福 CS336，第 7 讲)](../references.md#r130)。例如，把两只杯子的场景描述和“拿起杯子”作为输入，把“请问要拿哪一只？”作为示范回答。训练时逐个预测示范回答里的词元，根据交叉熵更新可训练参数。示范也可以来自机械臂。[OpenVLA](./vla.md) 就把示范动作写成词元，用图像和指令预测它们[(M. J. Kim et al., 2024)](../references.md#r24)。

<!-- study 3.24 -->
***讲义***　[《Happy-LLM》 第 4 章 §4.2.2　SFT](https://datawhalechina.github.io/happy-llm/#/chapter4/第四章%20大语言模型?id=_422-sft)　看天气预报问答，分清哪段是用户指令，哪段是模型要模仿的示范。

***视频***　[斯坦福 CME295 第 3 讲 · 用指令与示范回答训练模型 · 31:47–35:59](https://www.youtube.com/watch?v=S3bCDcJhz4s&t=1907s)

***论文***　[Ouyang et al., 2022 · 图 2](https://arxiv.org/pdf/2203.02155#page=3)　看第一步人类示范如何成为训练样本。
<!-- /study -->

<a name="concept-3-25"></a>

**概念 3.25　偏好对齐**　有时很难写出唯一的理想回答，却容易比较两种回答。偏好对齐利用这种比较，让模型更倾向于生成评价者认可的回答。面对两只杯子，甲问“请问要拿哪一只？”，乙说“我拿蓝杯”。如果评价者认为先澄清目标更合适，记录的就是“甲优于乙”。InstructGPT 先用排序训练奖励模型，再用它给新回答打分[(Ouyang et al., 2022)](../references.md#r129)。

<!-- study 3.25 -->
***讲义***　[《Happy-LLM》 第 6 章 §6.4.2　主流方法概览](https://datawhalechina.github.io/happy-llm/#/chapter6/第六章%20大模型训练流程实践?id=_642-主流方法概览)　对比 RLHF 和 DPO，判断哪条路线需要单独训练奖励模型。

***视频***　[斯坦福 CME295 第 3 讲 · 从人对候选回答的偏好中学习 · 46:37–50:26](https://www.youtube.com/watch?v=S3bCDcJhz4s&t=2797s)
<!-- /study -->

<a name="concept-3-26"></a>

**概念 3.26　强化学习后训练**　模型先生成回答，再根据得分更新策略，以提高预期奖励[(斯坦福 CS336，第 7 讲)](../references.md#r130)。InstructGPT 用奖励模型评分，用 [PPO](../rl/ppo.md) 更新策略[(Ouyang et al., 2022)](../references.md#r129)。若答案可验证，还可以直接核对结果。课件中，模型对“2 加 3”回答了四次，得分依次为 1、1、0、0，平均为 0.5。[GRPO](../rl/grpo.md) 利用组内差异指导更新[(Shao et al., 2024)](../references.md#r100)。采样和打分时策略参数保持固定，执行优化步骤时才改变。

<!-- study 3.26 -->
***讲义***　[《Happy-LLM》 第 8 章 §8.1.1　从语言模型到强化学习策略](https://datawhalechina.github.io/happy-llm/#/chapter8/第八章%20大模型强化学习?id=_811-从语言模型到强化学习策略)　把前缀、下一个词元和回答得分分别对应到状态、动作和奖励，再看策略更新的目标。

***视频***　[斯坦福 CME295 第 3 讲 · 根据奖励模型的评分更新语言模型 · 1:01:49–1:05:38](https://www.youtube.com/watch?v=S3bCDcJhz4s&t=3709s)
<!-- /study -->

<a name="slides"></a>

<!-- slides -->
[完整课件下载](../appendix/slides.md)
