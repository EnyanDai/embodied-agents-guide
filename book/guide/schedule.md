# 十二周学习计划

前两周认识智能体，第 3–7 周并行读两章基础，每周合计约 4–6 小时。第 8 周起集中做一个项目。按知识点查阅时，用[必懂概念清单](./concepts.md)。

<!-- calendar -->
[选择起始日，生成可分享的日期表](https://enyandai.github.io/embodied-agents-guide/guide/schedule/#calendar)

| 周次 | 强化学习基础 | 生成式模型基础 |
| --- | --- | --- |
| 3 | [强化学习智能体](../rl/return.md)与 [MDP](../rl/mdp.md) | [注意力](../generative/attention.md) |
| 4 | [价值函数](../rl/planning.md)、[经验](../rl/learning.md)与 [Q 学习](../rl/decisions.md) | [Transformer](../generative/transformer.md) |
| 5 | [Actor–Critic](../rl/control.md) 与 [PPO](../rl/ppo.md) | [自回归](../generative/language.md) |
| 6 | [SAC](../rl/sac.md) 与经验回放 | [扩散模型](../generative/diffusion.md) |
| 7 | [GRPO](../rl/grpo.md) 与[算法对照](../rl/reading.md) | [OpenVLA](../generative/vla.md) 与 [Diffusion Policy](../generative/policy.md) |

## 第 1 周　认识智能体

**约 4 小时**　[智能体](../agents/intro.md) · [提示与上下文](../agents/context.md) · [工具调用](../agents/tools.md)

看抓瓶录像，指出目标、观测和动作。在[桌面模拟](../agents/tools.md#tools)中调用一次工具，找出参数和结果。

## 第 2 周　使用智能体系统

**约 5 小时**　[执行循环](../agents/loop.md) · [技能](../agents/skills.md) · [运行框架](../agents/harness.md)

看抽屉实验的两次干扰，解释为什么重试步骤不同。再看[调试记录](../agents/coding.md)，找出一次修改和对应的测试结果。[37](../references.md#r37)

## 第 3 周　哪些信息影响下一步？

**约 4 小时**　[强化学习智能体](../rl/return.md) · [MDP](../rl/mdp.md)　｜　[注意力](../generative/attention.md)

用两只不同颜色的杯子举例。说出状态、观测、动作和奖励。交换杯子的位置，指令没变，图像里要关注的区域呢？

## 第 4 周　怎样利用前几步的信息？

**约 5 小时**　[回报与价值](../rl/planning.md) · [从经验学习](../rl/learning.md) · [Q 学习](../rl/decisions.md)　｜　[Transformer](../generative/transformer.md)

在[重试算例](../rl/planning.md#retry)中改一次折扣因子。再对照课件中的因果掩码，指出预测下一个词时能用到哪些信息。

## 第 5 周　怎样改变一个动作的概率？

**约 5 小时**　[策略梯度](../rl/control.md) · [PPO](../rl/ppo.md)　｜　[自回归生成](../generative/language.md)

拖动[概率比](../rl/ppo.md#clip)，看正负优势对应的曲线在哪里变平。对照[词元概率](../generative/language.md#softmax)，区分动作概率和新旧策略的概率比。

## 第 6 周　怎样保留多种选择？

**约 5 小时**　[SAC](../rl/sac.md)　｜　[扩散模型](../generative/diffusion.md)

用两种抓法解释[熵与探索](../rl/sac.md#entropy)。对照扩散课件，看看同一场景能否从不同噪声起点生成不同路径。

## 第 7 周　怎样评价和生成动作？

**约 6 小时**　[GRPO](../rl/grpo.md) · [算法对照](../rl/reading.md)　｜　[OpenVLA](../generative/vla.md) · [Diffusion Policy](../generative/policy.md)

先给同一问题的四个回答打分，解释[组内比较](../rl/grpo.md#group)。再比较取杯与推块的输出。对人形动作跟踪感兴趣，可选读 [SuperMimic](../rl/models.md)。

## 第 8 周　确定一个研究问题

**约 4 小时**　[比较六个选题](./project.md#topics)

选一个能在五周内验证的猜想。列两种方案、唯一改动和评价指标，留出一批未见过的测试条件。[52](../references.md#r52)

## 第 9 周　建立基准

**约 6 小时**　[基准与实验记录](./project.md#baseline)

让简单规则先完成一次任务。写下运行命令、输入和参数，保留一次成功和一次失败。请同伴照着记录复现。

## 第 10 周　第一次对照

**约 6 小时**　[对照与测试](./project.md#compare)

两种方法用相同的输入和预算。逐次保存结果，超时和失败也计入总次数。[51](../references.md#r51)

## 第 11 周　独立测试与失败分析

**约 5 小时**　[测试条件](./project.md#compare)

换上预留的场景，汇总成功次数和总数。挑一条反例，找出两种方法最早在哪一步作出不同选择。[44](../references.md#r44)

## 第 12 周　展示与复现

**约 5 小时**　[个人项目报告](./project.md#report)

准备一段演示、一张对照表、一个失败案例和复现说明。请同伴检查结论是否与数据相符。[52](../references.md#r52)
