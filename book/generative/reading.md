# 课程与文献导读

先用两只杯子追踪语言条件，再用推块实验看动作随观测变化。能说清“已知的条件是什么，模型生成的量是什么”，就有了比较这些工作的共同依据。

## 两周阅读次序

| 周次与概念 | 先看或先读 | 对照实验 | 按需补读 |
| --- | --- | --- | --- |
| 第 4 周 · 词元和语言建模 | 清华 3-18 分词[16](../references.md#r16)、3-12 语言建模[17](../references.md#r17) | 补全“把蓝色的杯子放到……”并标出每步输入。 | CS336 第 1 讲 [1:00:32](https://www.youtube.com/watch?v=SQ3fZ1sAqXI&t=3632s)[18](../references.md#r18)，GPT §3.1[19](../references.md#r19) |
| 第 4 周 · 注意力和 VLA | 清华 3-2 注意力[21](../references.md#r21)，OpenVLA 图 2[24](../references.md#r24) | 给图像、指令和动作各画一条线，找出它们汇合的位置。 | 清华第 8 章[15](../references.md#r15)、北航第 1–2 章[23](../references.md#r23)、注意力原论文 §3.2.1[22](../references.md#r22) |
| 第 5 周 · 加噪和去噪 | 上海交大第 16 讲[25](../references.md#r25)，DDPM 图 6[27](../references.md#r27) | 标出加噪的步数，说明它为何与机械臂执行时间不同。 | CS231n 第 14 讲[26](../references.md#r26) |
| 第 5 周 · 扩散策略 | Diffusion Policy 图 2a 和图 3[28](../references.md#r28) | 对照推块录像，画出观察、预测和执行的三个时间区间。 | CS285 第 3 讲[10](../references.md#r10)、CS224R 第 2 讲[14](../references.md#r14) |

## 论文先读哪一部分

**OpenVLA[24](../references.md#r24) 与 Diffusion Policy[28](../references.md#r28) 对读。** 前者先看图 2，找出将连续数值写成离散词元的位置。后者先看图 2a，找出预测了一段却只执行一部分的位置。把“输入条件、输出形式、何时看新图像”写成三列，分别填一行。动作表示与生成方式可以组合。

**需要推导时再读 DDPM[27](../references.md#r27)。** 看图 6 后返回公式 (4)，带入 §2.3 的单坐标例子。只要能区分“原样本、噪声等级、已知噪声、预测噪声”这四个量，第一遍就可以停下来。

## 对照讲义逐页读

以下页码用于解答具体问题。CS224N[20](../references.md#r20) 的第 4、5 讲适合第 4 周，第 5 周按轨迹上的问题选读。

斯坦福大学[CS224N](https://web.stanford.edu/class/cs224n/) 中有语言建模与注意力两讲。在两种任务中，同一组输入都可能对应多个合理的输出。

### 一　下一个词元

第 4 讲[第 3–4 页](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture04-rnnlm.pdf#page=3)把预测下一个词与整句话的概率联系起来。[第 15–18 页](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture04-rnnlm.pdf#page=15)逐词生成一句话，[第 26–31 页](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture04-rnnlm.pdf#page=26)逐词计算训练损失。对照“请把水倒进杯子里”，标出哪一次输入含有“杯”。再读 GPT 论文[第 3.1 节公式（1）](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf#page=3)。若想知道“杯子”会被切成几个词元，补读第 7 讲[第 5–7 页](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture07-pretraining.pdf#page=5)的子词分割。

### 二　上下文与注意力

第 5 讲[第 26–30 页](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture05-transformers.pdf#page=26)用翻译演示如何给输入的各个位置分配权重，[第 40–42 页](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture05-transformers.pdf#page=40)转入自注意力。对照例 2.1 的归一化方法，重算[§2.2](../generative/vla.md) 的两个权重。缩放因子与向量维数的关系见[第 59 页](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture05-transformers.pdf#page=59)和 Vaswani 等人[第 3.2.1 节](https://arxiv.org/pdf/1706.03762#page=4)。防止提前看见后文的掩码见[第 50 页](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture05-transformers.pdf#page=50)。

### 三　从词元到机械臂动作

沿 OpenVLA 的[图 2](https://arxiv.org/pdf/2406.09246#page=4)追踪图像和指令，读[第 3.2 节](https://arxiv.org/pdf/2406.09246#page=5)，核对哪些词元参与损失计算。再看斯坦福 CS224R 第 17 讲[第 5–6 页](https://cs224r.stanford.edu/slides/17_cs224r_rl_vlas_2026.pdf#page=5)，比较动作专家直接预测连续动作的做法。

### 四　多条路径与扩散策略

CS224R 第 2 讲[第 6–10 页](https://cs224r.stanford.edu/slides/02_cs224r_imitation_2026.pdf#page=6)用转向示范说明平均动作的局限。回看[图 2.3](../generative/policy.md#fig-2-3)，再读伯克利 CS285 第 3 讲[第 16–18 页](https://rail.eecs.berkeley.edu/deeprlcourse-sp26/static/slides/lec-3.pdf#page=16)。对照 Diffusion Policy 的[图 2a](https://arxiv.org/pdf/2303.04137#page=3)和[图 3](https://arxiv.org/pdf/2303.04137#page=5)，分别数出观测、预测和执行的步数，比较物块两侧的接近路径。

### 选读　去噪训练

从 DDPM 的[图 6](https://arxiv.org/pdf/2006.11239#page=7)回到[公式（4）](https://arxiv.org/pdf/2006.11239#page=2)。把例 2.3 的数值代入[算法 1](https://arxiv.org/pdf/2006.11239#page=4)。对照[算法 2](https://arxiv.org/pdf/2006.11239#page=4)，找出生成时未知的量。噪声分布见 [CS109 正态分布](https://chrispiech.github.io/probabilityForComputerScientists/en/part2/normal/)。

有强化学习基础的读者可以接着读 CS224R 第 17 讲[第 13–16 页](https://cs224r.stanford.edu/slides/17_cs224r_rl_vlas_2026.pdf#page=13)。设机器人抓同一只杯子，有时抓稳，有时打滑。若两类轨迹都进入训练集，怎样让下一轮训练更多地利用抓稳的经验？讲义在这里再次用到了第一章的价值函数。

## 章末练习

把两只杯子交换位置，用相同的指令各问一次。若模型两次都选左边，列出还需要的对照。把这组照片和判断留给 [B1](../generative/projects.md#b1)。
