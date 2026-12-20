# 参考资料

按正文中的编号查找录像、慕课、讲义和论文。课程录像可以直接进入对应讲次，慕课需按章查找，部分平台要求登录或选课。不同学期的录像和讲义按主题配对，页码按 PDF 文件顺序计。

<a name="r01"></a>

## 01 · 中文录像 · [马尔可夫决策过程 I](https://www.bilibili.com/video/BV1ZaHfekEyL/)

上海交通大学 · 张伟楠\
第 3 讲 I · 21:33

先看状态怎样转移，再看决策。把动作固定，画出夹爪滑落后返回哪一个状态。

<a name="r02"></a>

## 02 · 中文慕课 · [人工智能原理](https://www.icourse163.org/course/PKU-1002188003)

北京大学 · 王文敏 · 中国大学 MOOC\
11.3 强化学习，2.2–2.4 智能体

第 1 周读 11.3 的强化学习框架。第 6 周回到第 2 章，依次看理性智能体、任务环境和智能体结构。

<a name="r03"></a>

## 03 · 中文慕课 · [强化学习的数学原理](https://www.icourse163.org/course/XHUN-1470436188)

西湖大学 · 赵世钰 · 中国大学 MOOC\
第 1 课 Part 1–2，第 2 课 Part 1、2、5

按状态、策略、状态价值、贝尔曼方程的次序读。用抓取的三个状态替换课中的例子。

<a name="r04"></a>

## 04 · 教材 · [动手学强化学习](https://hrl.boyuai.com/chapter/1/%E9%A9%AC%E5%B0%94%E5%8F%AF%E5%A4%AB%E5%86%B3%E7%AD%96%E8%BF%87%E7%A8%8B/#33-%E9%A9%AC%E5%B0%94%E5%8F%AF%E5%A4%AB%E5%A5%96%E5%8A%B1%E8%BF%87%E7%A8%8B)

张伟楠、沈键、俞勇 · 中文在线版\
第 3 章 §3.3–3.4

先写出固定抓法的状态转移，翻到下一节再加入“调手腕”这一动作。

<a name="r05"></a>

## 05 · 英文录像 · [CS234 · Given a Model of the World](https://www.youtube.com/watch?v=E3f2Camj0Is)

Stanford University · Emma Brunskill · 2019 冬季\
Lecture 2 · 1:13:36 · 策略评价与改进

第 1 周从 13:05 看到 23:19，标出状态、奖励和折扣。第 2 周再看策略迭代，比较改变第一步动作的收益。

[13:05 马尔可夫奖励过程](https://www.youtube.com/watch?v=E3f2Camj0Is&t=785s) · [14:37 回报与价值](https://www.youtube.com/watch?v=E3f2Camj0Is&t=877s) · [16:32 折扣因子](https://www.youtube.com/watch?v=E3f2Camj0Is&t=992s) · [23:19 贝尔曼方程](https://www.youtube.com/watch?v=E3f2Camj0Is&t=1399s) · [50:48 策略迭代](https://www.youtube.com/watch?v=E3f2Camj0Is&t=3048s)

<a name="r06"></a>

## 06 · 讲义 · [CS234 · Reinforcement Learning](https://web.stanford.edu/class/cs234/slides/lecture1pre.pdf#page=48)

Stanford University · 2026 冬季\
第 1 讲第 48–57 页，第 2–4 讲选读

先用火星车读懂回报和状态价值，再读时序差分与 Q 学习。各页的直达链接见 §1.5。

<a name="r07"></a>

## 07 · 中文慕课 · [人工智能：模型与算法](https://www.icourse163.org/course/ZJU-1003377027)

浙江大学 · 吴飞 · 中国大学 MOOC\
第 10 章 §10.2–10.3

对照动作价值与 Q 学习，手算一次成功后表中哪个数会变化。

<a name="r08"></a>

## 08 · 中文录像 · [无模型控制方法 I](https://www.bilibili.com/video/BV1USHfeFEZV/)

上海交通大学 · 张伟楠\
第 6 讲 I · 39:41

带着一条转移记录看。找出实际观测的奖励和下一状态的估值，二者在更新时承担不同作用。

<a name="r09"></a>

## 09 · 教材 · [CS188 · Introduction to Artificial Intelligence](https://inst.eecs.berkeley.edu/~cs188/textbook/)

University of California, Berkeley · 在线教材\
§1.1，§4.1.1，§5.3.3，§5.4.1

按需查智能体、折扣、Q-learning 和探索。内部小节直达链接见 §1.5 与 §3.5。

<a name="r10"></a>

## 10 · 讲义 · [CS185/285 · Deep Reinforcement Learning](https://rail.eecs.berkeley.edu/deeprlcourse-sp26/)

University of California, Berkeley · 2026 春季\
第 3、5、6 讲

先读模仿学习在多个合理动作之间的困难，再读策略梯度与演员–评论家方法。

<a name="r11"></a>

## 11 · 论文 · [QT-Opt: Scalable deep reinforcement learning for vision-based robotic manipulation](https://arxiv.org/pdf/1806.10293#page=8)

Kalashnikov, D., Irpan, A., Pastor, P., et al. (2018) · Proceedings of the Conference on Robot Learning\
图 4 → §4.1 → 表 1

跟踪一次物体滚动后的修正，再看价值估计与测试条件。

<a name="r12"></a>

## 12 · 论文 · [Eureka: Human-level reward design via coding large language models](https://arxiv.org/pdf/2310.12931#page=2)

Ma, Y. J., Liang, W., Wang, G., et al. (2024) · International Conference on Learning Representations\
图 2、算法 1、§4.1–4.2

沿图 2 区分谁写奖励、谁训练、谁做评测，再核对比较时固定了什么。

<a name="r13"></a>

## 13 · 英文录像 · [CS224R · Reward Learning](https://www.youtube.com/watch?v=PDIxDhA9Z6Y)

Stanford University · 2025 春季\
Lecture 8 · 1:05:58 · 奖励学习

从 26:28 的奖励学习概述开始，看到 43:25。记下一个评分高但任务失败的例子。

[26:28 奖励学习](https://www.youtube.com/watch?v=PDIxDhA9Z6Y&t=1588s) · [28:33 目标分类器](https://www.youtube.com/watch?v=PDIxDhA9Z6Y&t=1713s) · [43:25 偏好学习](https://www.youtube.com/watch?v=PDIxDhA9Z6Y&t=2605s) · [58:40 语言模型反馈](https://www.youtube.com/watch?v=PDIxDhA9Z6Y&t=3520s)

<a name="r14"></a>

## 14 · 讲义 · [CS224R · Deep Reinforcement Learning](https://cs224r.stanford.edu/slides/08_cs224r_reward_learning_2026.pdf#page=12)

Stanford University · 2026 春季\
第 8 讲第 12–15 页，另读第 2、15、17、18 讲

注意策略怎样利用分类器的误差。准备个人项目时转到第 18 讲有关选题、基准和汇报的部分。

<a name="r15"></a>

## 15 · 中文慕课 · [大数据与机器智能](https://www.xuetangx.com/course/thu08091010085/31385243)

清华大学 · 学堂在线\
第 8 章语言模型与 Transformer，第 11 章 OpenRL 报告

第 4 周先听语言建模与 Transformer。想扩展强化学习项目时，再看 OpenRL 部分。

<a name="r16"></a>

## 16 · 中文录像 · [大模型交叉研讨课 · 分词](https://www.bilibili.com/video/BV1UG411p7zv/?p=38)

清华大学 NLP 与 OpenBMB\
3-18 · 01:51

把“杯子”看作一个或两个词元，两种切法下模型各要预测几次？

<a name="r17"></a>

## 17 · 中文录像 · [大模型交叉研讨课 · 语言建模概述](https://www.bilibili.com/video/BV1UG411p7zv/?p=32)

清华大学 NLP 与 OpenBMB\
3-12 · 05:11

分别写出预测“杯”和“子”时模型已经看见的文字。

<a name="r18"></a>

## 18 · 英文录像 · [CS336 · Overview and Tokenization](https://www.youtube.com/watch?v=SQ3fZ1sAqXI)

Stanford University · 2025 春季\
Lecture 1 · 1:18:59 · 分词部分

从 1:00:32 开始看分词器。把字、词和模型词元区分开。

[1:00:32 分词器如何工作](https://www.youtube.com/watch?v=SQ3fZ1sAqXI&t=3632s)

<a name="r19"></a>

## 19 · 论文 · [Improving language understanding by generative pre-training](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf#page=3)

Radford, A., Narasimhan, K., Salimans, T., and Sutskever, I. (2018) · OpenAI technical report\
§3.1 式 (1)

圈出当前真实词元和之前的上下文，解释为什么训练时可以算损失。

<a name="r20"></a>

## 20 · 讲义 · [CS224N · Natural Language Processing with Deep Learning](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture04-rnnlm.pdf#page=3)

Stanford University · 2026 冬季\
第 4 讲第 3–4 页，另读第 3、5、7、10 讲

先从单步预测读到句子概率。§2.5 按页列出注意力和分词，§3.5 给出工具调用的代码。

<a name="r21"></a>

## 21 · 中文录像 · [大模型交叉研讨课 · 注意力机制](https://www.bilibili.com/video/BV1UG411p7zv/?p=22)

清华大学 NLP 与 OpenBMB\
3-2 · 08:14

用查询与键的相似度解释两只杯子的权重。再追踪权重最后乘的是哪个向量。

<a name="r22"></a>

## 22 · 论文 · [Attention is all you need](https://arxiv.org/pdf/1706.03762#page=4)

Vaswani, A., Shazeer, N., Parmar, N., et al. (2017) · Advances in Neural Information Processing Systems, 30\
§3.2.1 式 (1)

留意缩放发生在 softmax 之前，权重归一化后再乘值向量。

<a name="r23"></a>

## 23 · 中文慕课 · [具身智能机器人视觉-语言大模型基础](https://www.xuetangx.com/course/buaaP080220261023o2/33785926)

北京航空航天大学 · 学堂在线\
第 1–2 章，选看第 3 章

在架构图上各追踪一次图像特征和指令词元。第 2 章看 OpenVLA 的动作输出，第 3 章留给准备部署的同学。

<a name="r24"></a>

## 24 · 论文 · [OpenVLA: An open-source vision-language-action model](https://arxiv.org/pdf/2406.09246#page=4)

Kim, M. J., Pertsch, K., Karamcheti, S., et al. (2024) · Proceedings of the Conference on Robot Learning\
图 2、§3.2

指出视觉与语言在哪一层合并，动作的数值范围怎样离散成词元。

<a name="r25"></a>

## 25 · 中文录像 · [基于扩散模型的强化学习](https://www.bilibili.com/video/BV12spzezE9Y/)

上海交通大学 · 张伟楠\
第 16 讲 · 45:57

先看前向加噪与反向生成。区分动作执行的时刻与生成一段动作所用的去噪步数。

<a name="r26"></a>

## 26 · 英文录像 · [CS231n · Generative Models 2](https://www.youtube.com/watch?v=Edr4uZFh4EE)

Stanford University · 2025 春季\
Lecture 14 · 1:12:08 · 扩散模型部分

先看 30:52–36:08。记下训练时已知的噪声，以及生成时模型需要预测的量。

[30:52 扩散模型](https://www.youtube.com/watch?v=Edr4uZFh4EE&t=1852s) · [45:48 条件扩散](https://www.youtube.com/watch?v=Edr4uZFh4EE&t=2748s) · [55:52 扩散 Transformer](https://www.youtube.com/watch?v=Edr4uZFh4EE&t=3352s)

<a name="r27"></a>

## 27 · 论文 · [Denoising diffusion probabilistic models](https://arxiv.org/pdf/2006.11239#page=7)

Ho, J., Jain, A., and Abbeel, P. (2020) · Advances in Neural Information Processing Systems, 33\
图 6 → 式 (4) → 算法 1、2

先看估计怎样逐步清晰，再比对训练时已知的噪声和生成时预测的噪声。

<a name="r28"></a>

## 28 · 论文 · [Diffusion Policy: Visuomotor policy learning via action diffusion](https://arxiv.org/pdf/2303.04137#page=3)

Chi, C., Feng, S., Du, Y., et al. (2023) · Robotics: Science and Systems\
图 2a、图 3

用不同笔触标出观测、预测和真实执行的时段。读图 3 时比较不同方向的接近路径。

<a name="r29"></a>

## 29 · 教材 · [CS188 · Agents](https://inst.eecs.berkeley.edu/~cs188/textbook/search/agents.html)

University of California, Berkeley · 在线教材\
第 1 章 §1.1

以开抽屉为例，分别写下环境、观测、执行器与评价任务成败的条件。

<a name="r30"></a>

## 30 · 中文录像 · [大模型交叉研讨课 · 提示模板构造](https://www.bilibili.com/video/BV1UG411p7zv/?p=45)

清华大学 NLP 与 OpenBMB\
4-5 · 17:25

用任务、观测、工具、输出要求组织提示。实际执行结果只能等工具返回。

<a name="r31"></a>

## 31 · 论文 · [The Prompt Report: A systematic survey of prompt engineering techniques](https://arxiv.org/pdf/2406.06608#page=5)

Schulhoff, S., Ilie, M., Balepur, N., et al. (2024) · arXiv:2406.06608\
§1.2.1 · 预印本

对照提示的组成，把用户目标、输入数据、示例和输出约束分开。

<a name="r32"></a>

## 32 · 英文录像 · [LLM Agents · History & Overview](https://www.youtube.com/watch?v=RM6ZArd2nVc)

UC Berkeley · RDI\
Shunyu Yao · 2024 秋季 · 1:08:43

看 10:27–15:14 的工具调用与 ReAct。写出一次失败怎样改变下一条请求，再跳到 48:56 对照具身应用。

[01:43 智能体的组成](https://www.youtube.com/watch?v=RM6ZArd2nVc&t=103s) · [10:27 工具与检索](https://www.youtube.com/watch?v=RM6ZArd2nVc&t=627s) · [12:39 ReAct](https://www.youtube.com/watch?v=RM6ZArd2nVc&t=759s) · [24:37 长期记忆](https://www.youtube.com/watch?v=RM6ZArd2nVc&t=1477s) · [48:56 物理世界中的应用](https://www.youtube.com/watch?v=RM6ZArd2nVc&t=2936s)

<a name="r33"></a>

## 33 · 论文 · [ReAct: Synergizing reasoning and acting in language models](https://arxiv.org/pdf/2210.03629#page=2)

Yao, S., Zhao, J., Yu, D., et al. (2023) · International Conference on Learning Representations\
图 1

按行动和观测交替读一遍，标出哪条观测改变了下一次行动。

<a name="r34"></a>

## 34 · 论文 · [Toolformer: Language models can teach themselves to use tools](https://arxiv.org/pdf/2302.04761#page=5)

Schick, T., Dwivedi-Yu, J., Dessì, R., et al. (2023) · Advances in Neural Information Processing Systems, 36\
表 1

分别标出模型写出的调用参数与工具返回的结果。

<a name="r35"></a>

## 35 · 中文录像 · [AI Agent 与决策大模型 I](https://www.bilibili.com/video/BV1TspzezEbE/)

上海交通大学 · 张伟楠\
第 15 讲 I · 32:58

比较生成一个词元和选择一项会改变环境的操作。把技能选择和电机控制分成两层。

<a name="r36"></a>

## 36 · 论文 · [Do as I can, not as I say: Grounding language in robotic affordances](https://arxiv.org/pdf/2204.01691#page=5)

Ahn, M., Brohan, A., Brown, N., et al. (2022) · Proceedings of the Conference on Robot Learning\
图 3、算法 1

找出语言模型分数和可行性分数分别来自哪里，重新给桌边的两项技能排序。

<a name="r37"></a>

## 37 · 论文 · [Inner Monologue: Embodied reasoning through planning with language models](https://arxiv.org/pdf/2207.05608#page=7)

Huang, W., Xia, F., Xiao, T., et al. (2022) · Proceedings of the Conference on Robot Learning\
图 1、图 2、表 3

限定到表 3 的移动操作两行，检查干扰条件和由人提供的信息。

<a name="r38"></a>

## 38 · 英文录像 · [Agentic AI · LLM Agent Evaluations & Project Overview](https://www.youtube.com/watch?v=VfOA2a0dj4w)

UC Berkeley · RDI\
2025 秋季 · 评测与项目设计 · 1:34:22

先看评测类型与案例。课程项目说明可留到第 8 周。配合 [51](#r51) 的评测讲义，分别定义整项任务的完成率、调用开销和失败类型。

<a name="r39"></a>

## 39 · 论文 · [OpenRUA: Robot-use agents are zero-shot visuomotor policies](https://arxiv.org/pdf/2610.02459#page=4)

Chu, Z., Barr, E. T., Le Goues, C., et al. (2026) · arXiv:2610.02459\
图 1–3 · 预印本

比较调用现成技能与依据机器人接口编写程序。注意每种方法预先获得了哪些工具。

<a name="r40"></a>

## 40 · 论文 · [Self-Taught Optimizer (STOP): Recursively self-improving code generation](https://arxiv.org/pdf/2310.02304#page=4)

Zelikman, E., Lorch, E., Mackey, L., and Kalai, A. (2024) · Conference on Language Modeling\
算法 1、图 4

区分被改进的程序和负责改进它的程序。确认语言模型参数是否参与更新。

<a name="r41"></a>

## 41 · 教材 · [Deep Learning](https://www.deeplearningbook.org/)

Goodfellow, I., Bengio, Y., and Courville, A. (2016) · MIT Press\
第 2–4 章、§6.5

从内积、条件概率和梯度三个主题按需补读。数学索引提供具体位置。

<a name="r42"></a>

## 42 · 教材 · [CS109 · Probability for Computer Scientists](https://chrispiech.github.io/probabilityForComputerScientists/en/)

Stanford University · Chris Piech\
第 1、2 部分

依次查条件概率、随机变量、期望和正态分布。按概念的直达链接见数学索引。

<a name="r43"></a>

## 43 · 讲义 · [CS229 · Linear Algebra Review and Reference](https://cs229.stanford.edu/section/cs229-linalg.pdf#page=4)

Stanford University · 2015 版\
第 4–5、10 页

做注意力例子时读内积。测量夹爪误差时查向量范数。

<a name="r44"></a>

## 44 · 教材 · [Data 8 · Computational and Inferential Thinking](https://inferentialthinking.com/chapters/17/2/training-and-testing/)

University of California, Berkeley\
§17.2 Training and Testing，另读 §14.6、§15.3

在选方法之前留出独立测试集。需要分析成功率或最小二乘时，再看另两节。

<a name="r45"></a>

## 45 · 实践文档 · [Python 教程 · 定义函数](https://docs.python.org/zh-cn/3/tutorial/controlflow.html#defining-functions)

Python Software Foundation · 中文文档\
第 4 章，定义函数

用一个定位函数对照形参、调用参数和返回值。区分返回“没有找到”与程序没有收到结果。

<a name="r46"></a>

## 46 · 教材 · [动手学深度学习](https://zh.d2l.ai/chapter_preliminaries/probability.html#%E6%9C%9F%E6%9C%9B%E4%B8%8E%E6%96%B9%E5%B7%AE)

Aston Zhang 等 · 中文在线版\
§2.3、§2.4、§2.6 与 §3.1、§3.4

用中文补读向量、梯度、期望与方差、正态分布和 softmax。各小节直达链接见数学索引。

<a name="r47"></a>

## 47 · 实践文档 · [Fetch Reach · Gymnasium-Robotics](https://robotics.farama.org/envs/fetch/reach/)

Farama Foundation\
Action Space / Observation Space / Rewards

查看动作的单位和幅度，分清夹爪实际位置与目标位置。先试手写控制器。

<a name="r48"></a>

## 48 · 实践文档 · [robomimic · Human Demonstrations](https://robomimic.github.io/docs/datasets/robomimic_v0.1.html#proficient-human-ph)

robomimic 团队\
Proficient Human (PH) · Can · low_dim

选低维示范。区分观测中的末端位置与动作数组，按完整示范划分训练和测试。

<a name="r49"></a>

## 49 · 讲义 · [CS329A · Self-Improving AI Agents](https://cs329a.stanford.edu/)

Stanford University · 2025 秋季\
课程目录，第 4、5、7 讲

选读。把改动一次提示、改进程序和改进负责改写的程序区分开。

<a name="r50"></a>

## 50 · 教材 · [Mathematical Foundations of Reinforcement Learning](https://github.com/MathFoundationRL/Book-Mathematical-Foundation-of-Reinforcement-Learning)

Zhao, S. (2025) · Springer\
第 1–2 章 · 作者配套资源

用来核对策略、回报、状态价值与贝尔曼方程的记号。

<a name="r51"></a>

## 51 · 讲义 · [CS294-196 · Agentic AI](https://rdi.berkeley.edu/agentic-ai/slides/LLM%20Agent%20Evaluations%20%26%20Project%20Overview.pdf#page=82)

University of California, Berkeley · 2025 秋季\
评测讲义第 19–20、82–85 页

第 19–20 页讨论人工评价。第 82–85 页用于写出一页实验计划。

<a name="r52"></a>

## 52 · 讲义 · [CS224R · How to Do Research](https://cs224r.stanford.edu/slides/18_cs224r_frontiers_how_to_research_2026.pdf#page=39)

Stanford University · 2026 春季\
第 18 讲第 39、46、50 页

分别用于第 8 周选题、第 9 周建立基准和第 12 周报告。

<a name="r53"></a>

## 53 · 教材 · [CS231n · Python Numpy Tutorial](https://cs231n.github.io/python-numpy-tutorial/)

Stanford University · 课程笔记\
Functions / Arrays / Array math

从一条轨迹中按时间取行，再按坐标取列。在纸上算一次结果后再运行程序。
