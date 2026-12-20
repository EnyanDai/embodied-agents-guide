# 近端策略优化（PPO）

一次抓取要花时间，能用同一批轨迹多练几轮吗？**近端策略优化**（PPO）通常归为同策略算法。它每轮先用当前策略采样，保存采样时的动作概率并估计[优势](./control.md)。接着在同一批数据上做多次小批量更新，再用新策略重新采样。[65](../references.md#r65)[66](../references.md#r66)

## 同一批更新，分母保持不变

假设在同一状态下，旧策略选择侧抓的概率是 0.4。新策略把它提高到 0.48，**概率比**就是 1.2。在这批数据上继续更新，仍用 0.4 作分母。连续动作则比较概率密度。[67](../references.md#r67)

以截断范围为 0.8 到 1.2 的 PPO-Clip 为例。[68](../references.md#r68)

- **优势为正**，提高侧抓概率有利。概率比达到 1.2 后，这条样本的目标值就停止增长。
- **优势为负**，降低侧抓概率有利。概率比降到 0.8 后，这条样本的目标值就停止增长。

<a name="clip"></a>

<!-- lab clip -->
[互动算例 · 概率比越大，目标值就越高吗？](https://enyandai.github.io/embodied-agents-guide/rl/ppo/#clip)

观察两条曲线各在哪一端变平。**概率比本身仍然可以越过阈值**。对照论文图 1[67](../references.md#r67)，或看斯坦福录像 31:34[65](../references.md#r65)。

<a name="slides"></a>

<!-- slides -->
[AIAA5032 课件](../appendix/slides.md)　[W6 p.146](../media/aiaa5032/w06-146.jpg) · [W6 p.147](../media/aiaa5032/w06-147.jpg) · [W6 p.150](../media/aiaa5032/w06-150.jpg) · [W6 p.151](../media/aiaa5032/w06-151.jpg) · [W6 p.152](../media/aiaa5032/w06-152.jpg) · [W6 p.158](../media/aiaa5032/w06-158.jpg) · [W6 p.143](../media/aiaa5032/w06-143.jpg)
