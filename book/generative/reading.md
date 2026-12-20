# 课程与文献导读

第 3–7 周和[第二章](../rl/reading.md)并行学习。第二章看机器人怎样从经验改进策略，这里看模型怎样根据观测生成动作。每周先选一段录像或一份讲义，遇到具体问题再查原文。

| 周次与问题 | 录像或慕课 | 讲义与原文 |
| --- | --- | --- |
| 第 3 周　[注意力](./attention.md)如何给两个区域分配权重？ | 清华 3-2[21](../references.md#r21)，CS231n 第 8 讲 38:40[76](../references.md#r76) | 第 48–51 页[77](../references.md#r77)，原文 §3.2.1 式（1）[22](../references.md#r22) |
| 第 4 周　[Transformer](./transformer.md)中哪些位置可以交换信息？ | 清华第 8 章[15](../references.md#r15)，CS231n 第 8 讲 55:26[76](../references.md#r76) | 第 86–89 页[77](../references.md#r77)，沿一列寻找残差连接 |
| 第 5 周　[自回归](./language.md)怎样给一串词元算概率？ | 清华 3-12[17](../references.md#r17)，CS231n 第 13 讲 32:34[78](../references.md#r78) | 第 53–56 页[79](../references.md#r79)，GPT §3.1 式（1）[19](../references.md#r19) |
| 第 6 周　[扩散模型](./diffusion.md)训练时已知什么？ | CS231n 第 14 讲 30:52[26](../references.md#r26)，上海交大第 16 讲[25](../references.md#r25) | 第 38–41 页[80](../references.md#r80)，DDPM 图 6、算法 1 和 2[27](../references.md#r27) |
| 第 7 周　[OpenVLA](./vla.md)怎样编码一次动作？ | 北航第 1–2 章[23](../references.md#r23)，Pertsch 34:07[92](../references.md#r92) | CS224R 第 17 讲第 5–6 页[81](../references.md#r81)，OpenVLA 图 2、§3.2[24](../references.md#r24) |
| 第 7 周　[Diffusion Policy](./policy.md)什么时候重新规划？ | CS224R 第 2 讲 14:40[83](../references.md#r83) | 第 11–14、19 页[82](../references.md#r82)，原文图 2a[28](../references.md#r28) |

## 对照两篇机器人论文

在 OpenVLA 图 2 的三行动作旁分别标上维数，检查相加是否为 7。再在 Diffusion Policy 图 2a 上圈出四个实际执行的时刻。前者用一串离散词元表示一次动作，后者对多个时刻的连续动作一起去噪。两者都可以用 Transformer 作网络骨架。想看它怎样用于去噪，可从 CS231n 第 14 讲 55:52 看起[26](../references.md#r26)。

**选读　从示范到强化学习。** 看 $\pi^{*}_{0.6}$ 论文图 1[94](../references.md#r94)。研究者收集机器人的自主尝试和人类纠正，更新价值函数，再估计动作的[优势](../rl/control.md)。哪些动作会得到正面标记？这些标记如何帮助训练下一版策略？
