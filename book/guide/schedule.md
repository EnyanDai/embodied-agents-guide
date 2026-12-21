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

## 第 3 周　怎样执行计划，并从失败中改进？

[ReAct](../agents/tools.md#concept-1-15)　·　[编程智能体与运行框架](../agents/tools.md#concept-1-16)　·　[任务规划与多智能体协作](../agents/coordination.md)　·　[递归自我改进（RSI）](../agents/coordination.md#concept-1-22)

请编程智能体为“水瓶中途移动”补一个测试。检查它读了哪些文件、执行了什么命令、用什么证据判断测试通过。请同伴只看记录，找出可能漏检的情况。再读红环案例，想想如何让智能体根据漏检记录，自己设计下一轮测试。

<a name="week-4"></a>

## 第 4 周　怎样描述环境，怎样利用观测？

**强化学习**　从 [SuperMimic 的动作跟踪](../rl/return.md)出发，用 [MDP](../rl/mdp.md) 描述任务。对照 [QT-Opt 的三组输入](../rl/mdp.md#concept-2-10)，说清为什么一幅照片可能不够。再用[贝尔曼方程](../rl/planning.md#concept-2-20)和[时序差分](../rl/learning.md#concept-2-26)解释一次抓取怎样影响前一步的估值。

**大模型**　对照[鸟与水面的注意力图](../generative/attention.md#concept-3-1)，找出模型在生成两个词时分别关注哪里。再看 [Transformer 的原图](../generative/transformer.md#concept-3-8)，沿解码器的箭头找出这些信息怎样传到输出端。

<a name="week-5"></a>

## 第 5 周　怎样改变动作的概率？

**强化学习**　从 [Q 学习](../rl/decisions.md)读到[策略梯度与 Actor–Critic](../rl/control.md)。在 [PPO 算例](../rl/ppo.md#clip)中改变概率比，观察优势为正、为负时截断各在哪一侧生效。

**大模型**　跟着 [BPE 的合并记录](../generative/language.md#concept-3-16)把 lower 拆成两个已知片段。再从[自回归生成](../generative/language.md#concept-3-18)读到[交叉熵](../generative/language.md#concept-3-21)，解释模型给正确词元的概率提高时，损失怎样变化。

<a name="week-6"></a>

## 第 6 周　一个场景可以有几种合理的动作？

**强化学习**　对比 [PPO 的并行仿真](../rl/ppo.md#concept-2-53)和 [SAC 的实机训练](../rl/sac.md#concept-2-54)。如果每走一步都要花实机时间，经验回放有什么用？在[温度算例](../rl/sac.md#entropy)里观察策略怎样保留其他选择。

**大模型**　对照[监督微调](../generative/training.md#concept-3-24)和[偏好对齐](../generative/training.md#concept-3-25)，指出两种训练分别需要什么样的数据。再看[扩散模型](../generative/diffusion.md)，分辨训练时的噪声预测和生成时的反向采样。

<a name="week-7"></a>

## 第 7 周　模型怎样学会并执行动作？

**强化学习**　用 [GRPO 的组内比较](../rl/grpo.md#group)解释同一道题的所有答案都正确时，为什么难以区分优劣。对照 [PPO、SAC 与 GRPO](../rl/grpo.md#methods)，最后用 [SuperMimic 的算法图](../rl/models.md#concept-2-73)复述一轮训练。

**大模型**　看 [OpenVLA 取杯](../generative/vla.md#video-03-openvla)和 [Diffusion Policy 推块](../generative/policy.md#video-04-pusht)。分别指出模型的输入和输出，再用[实机参数表](../generative/policy.md#concept-3-44)解释为什么预测 16 步却只执行 6 步。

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
