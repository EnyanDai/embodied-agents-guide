# 数学与编程补读索引

先做本周的例子。算到哪一步卡住，就只读那一行推荐的内容。学完后，回到原来的数字或代码，再独立做一次。

## 中文快速查阅

《动手学深度学习》[46](../references.md#r46) 提供以下中文小节。概率基础可先看《动手学强化学习》[4](../references.md#r04) 中的例子。

| 遇到的问题 | 先补这里 | 回到正文 |
| --- | --- | --- |
| 重试两次，奖励按什么比例加权？ | [条件概率](https://zh.d2l.ai/chapter_preliminaries/probability.html#%E6%9D%A1%E4%BB%B6%E6%A6%82%E7%8E%87)、[期望与方差](https://zh.d2l.ai/chapter_preliminaries/probability.html#%E6%9C%9F%E6%9C%9B%E4%B8%8E%E6%96%B9%E5%B7%AE) | [§1.1](../rl/return.md) |
| 一次更新为什么减掉梯度？ | [链式法则](https://zh.d2l.ai/chapter_preliminaries/calculus.html#sec-calculus-chain-rule) | [§1.3](../rl/control.md) |
| 分数如何变成概率？ | [softmax 运算](https://zh.d2l.ai/chapter_linear-networks/softmax-regression.html#sec-softmax-operation) | [§2.1](../generative/language.md) |
| 哪个区域与“蓝色”更匹配？ | [向量点积](https://zh.d2l.ai/chapter_preliminaries/linear-algebra.html#%E7%82%B9%E7%A7%AF) | [§2.2](../generative/vla.md) |
| 加噪时的随机数从哪来？ | [正态分布](https://zh.d2l.ai/chapter_linear-networks/linear-regression.html#%E6%AD%A3%E6%80%81%E5%88%86%E5%B8%83) | [§2.3](../generative/diffusion.md) |
| 怎样调用定位程序并得到结果？ | [Python 函数定义](https://docs.python.org/zh-cn/3/tutorial/controlflow.html#defining-functions) | [§3.1](../agents/loop.md) |

## 英文教材与讲义

按概念直达 CS109[42](../references.md#r42)、CS188[9](../references.md#r09)、CS229[43](../references.md#r43)、CS224N[20](../references.md#r20)、Data 8[44](../references.md#r44) 和 CS231n[53](../references.md#r53) 的相关位置。

| 正文 | 问题 | 选读位置 |
| --- | --- | --- |
| [§1.1 状态转移](../rl/return.md) | 给定状态后的成功概率 | [CS109 条件概率](https://chrispiech.github.io/probabilityForComputerScientists/en/part1/cond_prob/) |
| [§1.1 回报](../rl/return.md) | 对各种结果作加权平均 | CS109 [期望](https://chrispiech.github.io/probabilityForComputerScientists/en/part2/expectation/)、[方差](https://chrispiech.github.io/probabilityForComputerScientists/en/part2/variance/) |
| [§1.1 折扣](../rl/return.md) | 延迟两步时的奖励权重 | [CS188 有限时域与折扣](https://inst.eecs.berkeley.edu/~cs188/textbook/mdp/markov-decision-processes.html#411-finite-horizons-and-discounting) |
| [§1.1 价值方程](../rl/return.md) | 把方程组写成矩阵形式 | [CS229 矩阵与向量相乘](https://cs229.stanford.edu/section/cs229-linalg.pdf#page=4) |
| [§1.3 误差](../rl/control.md) | 计算预测值与目标值之差 | [Data 8 最小二乘法](https://inferentialthinking.com/chapters/15/3/method-of-least-squares/) |
| [§1.3 参数更新](../rl/control.md) | 由斜率判断参数变化方向 | [CS224N 导数与梯度](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture03-neuralnets.pdf#page=21) |
| [§1.3 复合函数](../rl/control.md) | 逐层计算参数的导数 | CS231n [链式法则](https://cs231n.github.io/optimization-2/#compound-expressions-with-chain-rule)、[反向传播](https://cs231n.github.io/optimization-2/#intuitive-understanding-of-backpropagation) |
| [§1.6 空间距离](../rl/projects.md) | 由坐标差计算欧氏距离 | [CS229 向量范数](https://cs229.stanford.edu/section/cs229-linalg.pdf#page=10) |
| [§2.1 词元预测](../generative/language.md) | 将一组分数归一化 | [CS231n softmax 运算](https://cs231n.github.io/linear-classify/#softmax-classifier) |
| [§2.1 语言模型](../generative/language.md) | 由真实词元的概率算损失 | [CS224N 交叉熵损失](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture03-neuralnets.pdf#page=18) |
| [§2.2 注意力](../generative/vla.md) | 计算成对特征的匹配程度 | CS229 [内积](https://cs229.stanford.edu/section/cs229-linalg.pdf#page=4)、[矩阵乘法](https://cs229.stanford.edu/section/cs229-linalg.pdf#page=5) |
| [§2.3 扩散模型](../generative/diffusion.md) | 抽取不同强度的噪声 | [CS109 正态分布](https://chrispiech.github.io/probabilityForComputerScientists/en/part2/normal/) |
| [§3.1 工具调用](../agents/loop.md) | 函数的参数和返回值 | [CS231n Python 函数](https://cs231n.github.io/python-numpy-tutorial/#functions) |
| [§3.3 成败判别](../agents/evaluation.md) | 表示多个事件同时发生 | [CS109 概率乘法法则](https://chrispiech.github.io/probabilityForComputerScientists/en/part1/prob_and/) |
| [§3.3 成功率](../agents/evaluation.md) | 判断抽样波动的大小 | [Data 8 比例与样本量](https://inferentialthinking.com/chapters/14/6/choosing-a-sample-size/) |

## 深入阅读

Goodfellow、Bengio 和 Courville 的 *Deep Learning*[41](../references.md#r41) 中，[2.2 节](https://www.deeplearningbook.org/contents/linear_algebra.html#pf4)和[2.5 节](https://www.deeplearningbook.org/contents/linear_algebra.html#pf9)分别讨论矩阵乘法和范数，[3.5–3.6 节](https://www.deeplearningbook.org/contents/prob.html#pf7)讲条件概率及乘法法则，[3.8 节](https://www.deeplearningbook.org/contents/prob.html#pf8)讲期望与方差。梯度法见[4.3 节](https://www.deeplearningbook.org/contents/numerical.html#pf3)，反向传播见[6.5 节](https://www.deeplearningbook.org/contents/mlp.html#pf25)。

## 程序练习

在纸上算过例 2.1 后，可照斯坦福 CS231n 的[数组运算示例](https://cs231n.github.io/python-numpy-tutorial/#array-math)写出两行 NumPy 程序，比较同时给两个分数加上常数前后的概率。
