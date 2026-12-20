# 十二周学习计划

前 3 周学会使用智能体，第 4–7 周并行学习强化学习和大模型，第 8–12 周完成一个具身智能体项目。每周约 4–6 小时。先读概念和案例，遇到难点再查对应的讲义、课件或视频。

<!-- calendar -->
[选择起始日，生成可分享的日期表](https://enyandai.github.io/embodied-agents-guide/guide/schedule/#calendar)

<a name="week-1"></a>

## 第 1 周　智能体怎样决定下一步？

[智能体与 AutoGen](../agents/intro.md#concept-1-1)　·　[大模型智能体](../agents/intro.md#concept-1-2)　·　[具身智能体与 SayCan](../agents/intro.md#concept-1-3)

第一天，读 AutoGen 的两份执行记录。两组助手都看见了碗，为什么只有一组完成了任务？圈出改变结果的那条消息。再看 SayCan，区分指令要求机器人做的事和它眼下能做到的事。

<a name="week-2"></a>

## 第 2 周　模型怎样用上新的信息？

[提示与上下文](../agents/context.md)　·　[检索与记忆](../agents/context.md#concept-1-7)　·　[推理与思维链](../agents/context.md#concept-1-9)　·　[工具、技能与执行循环](../agents/tools.md)

在[桌面模拟](../agents/tools.md#tools)里先定位水瓶，再把它挪走。比较直接抓取和重新定位的结果。指出哪一条观测已经过时，哪一次工具调用给出了新证据。

<a name="week-3"></a>

## 第 3 周　怎样组织一次完整的执行？

[ReAct](../agents/tools.md#concept-1-15)　·　[编程智能体与运行框架](../agents/tools.md#concept-1-16)　·　[任务规划与多智能体协作](../agents/coordination.md)

请编程智能体为“水瓶中途移动”补一个测试。检查它读了哪些文件、执行了什么命令、用什么证据判断测试通过。再请同伴只看记录，找出可能漏检的情况。

<a name="week-4"></a>

## 第 4 周　怎样描述环境，怎样利用观测？

**强化学习**　从 [SuperMimic 的动作跟踪](../rl/return.md)出发，用 [MDP](../rl/mdp.md) 描述任务。读[回报与价值函数](../rl/planning.md)，再看[怎样从经验估计价值](../rl/learning.md)。

**大模型**　读[注意力机制](../generative/attention.md)和 [Transformer](../generative/transformer.md)。给定“拿起蓝杯”，交换两只杯子的位置。指令、观测和应当执行的动作分别发生了什么变化？

<a name="week-5"></a>

## 第 5 周　怎样改变动作的概率？

**强化学习**　从 [Q 学习](../rl/decisions.md)读到[策略梯度与 Actor–Critic](../rl/control.md)。在 [PPO 算例](../rl/ppo.md#clip)中改变概率比，观察优势为正、为负时截断各在哪一侧生效。

**大模型**　跟着[分词器](../generative/language.md#concept-3-16)编码一句话，再看[自回归生成](../generative/language.md)。分清“下一个词元的概率”和“新旧策略给同一动作的概率之比”。

<a name="week-6"></a>

## 第 6 周　一个场景可以有几种合理的动作？

**强化学习**　在 [SAC 算例](../rl/sac.md#entropy)里改变温度，比较两种抓法的选择概率。回看 PPO，解释哪种方法能反复利用较早采集的经验。

**大模型**　读[预训练与后训练](../generative/training.md)，弄清示范数据怎样改变模型。再读[扩散模型](../generative/diffusion.md)，追踪一次从噪声到样本的生成过程。

<a name="week-7"></a>

## 第 7 周　模型怎样学会并执行动作？

**强化学习**　给同一问题的四个回答打分，观察 [GRPO 的组内比较](../rl/grpo.md#group)。再回到 [SuperMimic](../rl/models.md)，解释参考动作和世界模型分别起什么作用。

**大模型**　对照 [VLM 与 OpenVLA](../generative/vla.md) 和 [Diffusion Policy](../generative/policy.md)。用抓杯或推块举例，指出模型看到什么、输出什么、执行几步后需要重新观察。

<a name="week-8"></a>

## 第 8 周　提出一个可检验的问题

按[个人项目指南](./project.md#proposal)选一个场景。写清楚你想改变什么、用什么指标判断效果，提前留出独立测试场景。

<a name="week-9"></a>

## 第 9 周　建立基准

先让[最简单的方案](./project.md#baseline)完整运行。保留一次成功和一次失败的记录，让同伴按说明重现结果。

<a name="week-10"></a>

## 第 10 周　做一次对照

让[两种方案](./project.md#compare)处理相同的输入，使用相同的动作预算。逐次记录成功、失败和超时。

<a name="week-11"></a>

## 第 11 周　换场景测试

固定方案，用[预留场景](./project.md#compare)重新测试。挑一个出乎意料的结果，从两份记录中找出最早出现分歧的一步。

<a name="week-12"></a>

## 第 12 周　展示与复现

带上[项目演示和对照结果](./project.md#report)。请同伴根据说明复现一个案例，讨论哪些结论可以推广到新场景。
