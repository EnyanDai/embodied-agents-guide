# 算法对照与课程导读

对照三个算法，追踪一条经验从采集到更新策略的过程。

| 算法 | 经验从哪里来？ | 怎样评价？ | 如何更新策略？ |
| --- | --- | --- | --- |
| [PPO-Clip](./ppo.md) | 用最近一版策略采集轨迹，在这批数据上更新几轮 | 常用评论家估计状态价值，作为计算优势的基线 | 按优势增减动作概率，用截断减弱过大变化的激励。[67](../references.md#r67) |
| [SAC](./sac.md) | 从回放池抽取不同时期的交互记录 | 用两个 Q 网络估计动作价值，取较小值缓解高估 | 兼顾较高的动作价值和策略熵。[97](../references.md#r97) |
| [GRPO](./grpo.md) | 用同一版模型为同一道题生成一组回答 | 按结果评分时，用组内得分估计相对优势 | 逐词元计算截断目标，原论文另加 KL 散度惩罚。[100](../references.md#r100) |

**自检**　PPO 和 SAC 都能多次使用一条经验，为什么只有后者通常保留多轮旧数据？GRPO 省去了价值网络，为什么还需要给回答打分？

## 先修概念与课程

第 3–7 周与[第 3 章同步学习](../guide/schedule.md)。从智能体、MDP 和价值函数读起，再看策略梯度与 Actor–Critic。遇到不熟悉的概念，从对应行选一项材料即可。

| 问题 | 课程录像 | 课件或原文 |
| --- | --- | --- |
| [谁在做决定？](./return.md) | 上交第 1 讲 I[54](../references.md#r54)，CS234 第 1 讲 23:02[55](../references.md#r55) | 第 32–36 页[6](../references.md#r06) |
| [任务怎样写成 MDP？](./mdp.md) | 上交第 3 讲 I[1](../references.md#r01) | CS234 第 2 讲第 8–12 页[56](../references.md#r56) |
| [如何评价和改进策略？](./planning.md) | 西湖大学第 2 课[3](../references.md#r03)，CS234 第 2 讲 23:19[5](../references.md#r05) | 第 19–21、33–34 页[56](../references.md#r56) |
| [只有交互记录怎么办？](./learning.md) | CS234 第 3 讲 15:27、39:40[57](../references.md#r57) | 第 10–13、31–34 页[58](../references.md#r58) |
| [Q 表怎样变成网络？](./decisions.md) | 上交第 6、9 讲[8](../references.md#r08)[74](../references.md#r74)，CS224R 第 6 讲 33:50[61](../references.md#r61) | CS234 第 4 讲第 35–36、63–66 页[60](../references.md#r60) |
| [怎样直接优化策略？](./control.md) | CS224R 第 3、4 讲[62](../references.md#r62)[63](../references.md#r63) | 策略梯度[75](../references.md#r75)，优势估计[64](../references.md#r64) |
| [PPO 为什么截断？](./ppo.md) | CS224R 第 5 讲 31:34[65](../references.md#r65) | 第 12–14 页[66](../references.md#r66)，论文图 1[67](../references.md#r67) |
| [SAC 怎样复用旧经验？](./sac.md) | CS224R 第 5 讲 47:42、1:04:34[95](../references.md#r95) | 第 23–25、30 页[96](../references.md#r96)，算法 1[97](../references.md#r97)，中文第 14 章[98](../references.md#r98) |
| [GRPO 和 PPO 有何不同？](./grpo.md) | CME295 第 4 讲 1:07:29、1:09:42[99](../references.md#r99) | DeepSeekMath 图 4、算法 1[100](../references.md#r100) |
| [能用预测来训练吗？](./models.md) | 上交第 11 讲 I[72](../references.md#r72)，CS224R 第 11 讲 20:05[69](../references.md#r69) | 世界模型讲义第 10、12–14 页[70](../references.md#r70)，SuperMimic 图 2[12](../references.md#r12) |

## 按需补读

**从决策到学习**　中文可查浙大 10.2–10.3[7](../references.md#r07) 或《动手学强化学习》第 3、12 章[4](../references.md#r04)[68](../references.md#r68)。核对记号时查赵世钰教材第 1–2 章[50](../references.md#r50) 和伯克利 CS188 的折扣与探索[9](../references.md#r09)。

**从算法到实验**　先看伯克利 CS285 第 5、6 讲[10](../references.md#r10)，分清策略与价值估计。准备做奖励设计时，再对照斯坦福第 8 讲录像[13](../references.md#r13)和讲义[14](../references.md#r14)，找出高分却没完成任务的反例。
