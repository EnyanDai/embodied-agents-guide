# 课程与文献导读

抓瓶时，你会在什么时候允许重试？用三周回答它，先评价一套固定抓法，再比较两个动作，最后检查训练得分能否反映任务结果。每行选一条主线，遇到困难再补读同一行的材料。

## 三周阅读次序

| 周次与概念 | 先看或先读 | 看完回到抓瓶例子 | 按需补读 |
| --- | --- | --- | --- |
| 第 1 周 · MRP、回报 | 上海交大第 3 讲 I[1](../references.md#r01)，再读《动手学强化学习》§3.3[4](../references.md#r04) | 固定抓法，解释为何失败后要再等两步才能得分。 | 北大 11.3[2](../references.md#r02)，西湖第 1、2 课[3](../references.md#r03)，CS234 第 2 讲录像[5](../references.md#r05) |
| 第 2 周 · MDP、动作价值 | 浙大 10.2–10.3[7](../references.md#r07)，交大第 6 讲 I[8](../references.md#r08) | 手算一次成功、一次失败后的 Q 值，区分训练和评测。 | CS188 §5.3.3[9](../references.md#r09)，CS234 第 4 讲讲义[6](../references.md#r06) |
| 第 3 周 · 奖励与控制 | 看 Eureka 图 2[12](../references.md#r12)，选看 CS224R 奖励学习录像[13](../references.md#r13) | 列出一个得分很高却没拿稳瓶子的例子，另写一条独立验收标准。 | QT-Opt 图 4[11](../references.md#r11)，CS285 第 5–6 讲[10](../references.md#r10) |

## 论文先读哪一部分

**先读 Eureka[12](../references.md#r12)。** 把图 2 中的箭头翻译成三个问题。语言模型拿到了哪些信息？强化学习程序在哪一步运行？哪一项指标用来挑选下一轮的奖励？读到能自己画出这三个角色即可。做 A2 时再核对算法 1 和评测条件。

**选读 QT-Opt[11](../references.md#r11)。** 先找一段物体在夹爪闭合前改变位置的画面。再读价值函数的输入，最后核对测试时物体是否放回。它回答的是动作如何随新观测改变，与设计奖励是两个不同问题。

## 对照讲义逐页读

需要核对贝尔曼方程时，可查赵世钰的教材与配套资源[50](../references.md#r50)。下面按 PDF 页码定位推导。第一次学习每周完成上表的一行即可。CS234 的录像[5](../references.md#r05)与讲义[6](../references.md#r06)来自不同学期。

在斯坦福大学的[CS234](https://web.stanford.edu/class/cs234/modules.html) 课上，Emma Brunskill 用火星车的行驶路线讲解序贯决策。车走到哪一格，与夹爪是否已对准水瓶，都可以用状态表示。第一次读讲义时，可以把火星车的转移图和[图 1.2](../rl/return.md#fig-1-2) 并排放在一起。

### 一　固定策略下的回报

第 1 讲[第 48–52 页](https://web.stanford.edu/class/cs234/slides/lecture1pre.pdf#page=48)从马尔可夫链引入奖励，[第 53–57 页](https://web.stanford.edu/class/cs234/slides/lecture1pre.pdf#page=53)给出回报、折扣和贝尔曼方程。注意讲义用 $r_t$ 记当前奖励，本书用 $R_{t+1}$。把一次滑落、一次接近和一次成功依次写出，两种下标都应得到回报 $0.81$。若不熟悉加权平均，先读斯坦福 CS109 的[随机变量](https://chrispiech.github.io/probabilityForComputerScientists/en/part2/rvs/)和[期望](https://chrispiech.github.io/probabilityForComputerScientists/en/part2/expectation/)。

### 二　从状态到动作

第 2 讲[第 8–12 页](https://web.stanford.edu/class/cs234/slides/lecture2pre.pdf#page=8)给火星车加入动作。策略固定后，就可以用第 1.1 节的方法计算价值。再看[第 20–21 页](https://web.stanford.edu/class/cs234/slides/lecture2pre.pdf#page=20)，分别用“已经对准”和“已经对准，先调手腕”解释 $V$ 与 $Q$。关于时间代价，参读伯克利 CS188 [第 4.1.1 节](https://inst.eecs.berkeley.edu/~cs188/textbook/mdp/markov-decision-processes.html#411-finite-horizons-and-discounting)。

### 三　从尝试中学习

第 3 讲介绍两种估计方法。[第 10–13 页](https://web.stanford.edu/class/cs234/slides/lecture3pre.pdf#page=10)的蒙特卡洛方法等一次试验结束后再计算回报，[第 32–34 页](https://web.stanford.edu/class/cs234/slides/lecture3pre.pdf#page=32)的时序差分方法每走一步就能更新估计。第 4 讲[第 35–36 页](https://web.stanford.edu/class/cs234/slides/lecture4pre.pdf#page=35)把这一思路用于动作选择。照[式（1.5）](../rl/decisions.md#eq-1-5) 更新一次，再读伯克利 CS188 的[Q-learning](https://inst.eecs.berkeley.edu/~cs188/textbook/rl/mfl.html#533-q-learning) 与[探索策略](https://inst.eecs.berkeley.edu/~cs188/textbook/rl/eae.html#541-varepsilon-greedy-policies)。至此可以开始[选题 A1](../rl/projects.md#a1)。

### 四　奖励与评测

斯坦福 CS224R 第 8 讲[第 12–15 页](https://cs224r.stanford.edu/slides/08_cs224r_reward_learning_2026.pdf#page=12)展示了策略如何利用目标分类器的误差。对照[表 1.1](../rl/rewards.md#table-1-1)，再读 Eureka 的[图 2](https://arxiv.org/pdf/2310.12931#page=2)和[算法 1](https://arxiv.org/pdf/2310.12931#page=4)，分清谁提出奖励、谁训练策略、谁评判结果。[第 4.1、4.2 节](https://arxiv.org/pdf/2310.12931#page=6)给出了比较条件。

### 选读　连续控制

伯克利 CS285 [第 5 讲第 3–7 页](https://rail.eecs.berkeley.edu/deeprlcourse-sp26/static/slides/lec-5.pdf#page=3)与[第 6 讲第 4–6 页](https://rail.eecs.berkeley.edu/deeprlcourse-sp26/static/slides/lec-6.pdf#page=4)介绍策略梯度与演员–评论家方法。读 QT-Opt 时，先看[图 4](https://arxiv.org/pdf/1806.10293#page=8)中的动作，再看[第 4.1 节](https://arxiv.org/pdf/1806.10293#page=4)和[表 1](https://arxiv.org/pdf/1806.10293#page=7)，区别每次抓后放回物体与逐次清空料箱两种测试。

从火星车回到机械臂时，还要多考虑一个条件。火星车在相邻格子之间移动，夹爪却可以在一段连续距离内停下。若准备做[选题 A1](../rl/projects.md#a1)，可对照 CS234 第 4 讲[第 57–59 页](https://web.stanford.edu/class/cs234/slides/lecture4pre.pdf#page=57)，比较用表格和用函数表示动作价值各自需要哪些数据。

## 章末练习

先录下“触碰后立刻离开”和“晚一步到达并停稳”两条轨迹。请同伴分别按两项标准排序，再找一个会改变排序的条件。这两条记录可直接带进 [A2](../rl/projects.md#a2)。
