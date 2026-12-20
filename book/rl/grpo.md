# 组相对策略优化（GRPO）

在[自回归生成](../generative/language.md)中，语言模型每选一个词元，就做了一次决策。**组相对策略优化**（GRPO）让同一版模型对同一道题作答多次，用组内得分作比较，省去单独的价值网络。[99](../references.md#r99)[100](../references.md#r100)

## 一个回答，一份相对优势

假设四次回答的得分是 1、1、0、0。组内均值和标准差都是 0.5。各分数减去均值，再除以标准差，就得到 +1、+1、−1、−1。按最终结果评分时，同一回答里的所有生成词元共用这份**相对优势**，因此答对也不能保证每一步推理都正确。[100](../references.md#r100)

<a name="group"></a>

<!-- lab group -->
[互动算例 · 四次回答都正确时，还有组内差别吗？](https://enyandai.github.io/embodied-agents-guide/rl/grpo/#group)

把答对数调到 0 和 4。两组平均分不同，但各自的标准差都为零，无法直接做除法，组内也没有相对优劣。

对照 DeepSeekMath 图 4 和算法 1[100](../references.md#r100)，区分两次比较。和**采样时的旧策略**比，逐词元计算概率比并沿用 [PPO](./ppo.md) 的截断方法。和**参考策略**比，用 KL 散度惩罚过大的分布偏移。

<a name="slides"></a>

<!-- slides -->
[AIAA5032 课件](../appendix/slides.md)　[W6 p.166](../media/aiaa5032/w06-166.jpg) · [W6 p.169](../media/aiaa5032/w06-169.jpg) · [W6 p.170](../media/aiaa5032/w06-170.jpg) · [W6 p.171](../media/aiaa5032/w06-171.jpg) · [W6 p.172](../media/aiaa5032/w06-172.jpg) · [W6 p.173](../media/aiaa5032/w06-173.jpg) · [W6 p.167](../media/aiaa5032/w06-167.jpg)
