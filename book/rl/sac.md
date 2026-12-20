# 最大熵强化学习与 SAC

[PPO](./ppo.md) 更新几轮后，会换一批新轨迹。昨天的抓取记录还能派上什么用场？只要环境规律没变，即使新策略偏爱正抓，过去的侧抓记录仍能帮助估计侧抓的后果。**软演员–评论家算法**（SAC）就这样利用异策略数据。[95](../references.md#r95)[96](../references.md#r96)

## 旧经验怎样改进新策略？

从**经验回放池**抽取一次抓取记录，用实际奖励和下一状态的估值训练两个 Q 网络。估计下一步的价值时，用当前策略采样动作，取两个目标 Q 网络中较小的估值来缓解高估，并计入熵项。[97](../references.md#r97)

更新演员时，既希望它选择 Q 值高的动作，也希望它保留多种选择。两种抓法各占一半时，**策略熵**最高。只选一种时，熵为零。[98](../references.md#r98)

<a name="entropy"></a>

<!-- lab entropy -->
[互动算例 · 两种抓法的估值不变，温度会怎样改变选择？](https://enyandai.github.io/embodied-agents-guide/rl/sac/#entropy)

固定 Q 值，调高温度系数 α，观察两种抓法的概率怎样接近。再读算法 1[97](../references.md#r97)，找出采集新经验和抽取旧经验的两行。SAC 可以一边与环境交互，一边复用旧数据。

<a name="slides"></a>

<!-- slides -->
[AIAA5032 课件](../appendix/slides.md)　[W6 p.90](../media/aiaa5032/w06-090.jpg) · [W6 p.123](../media/aiaa5032/w06-123.jpg) · [W6 p.19](../media/aiaa5032/w06-019.jpg)
