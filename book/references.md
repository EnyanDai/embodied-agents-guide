# 参考资料

按作者、关键词或资料类型查找。录像附有讲次或时间点。部分慕课需登录选课，英文录像可能受网络限制。讲义和论文按 PDF 文件顺序计页，封面为第 1 页。

<a name="r01"></a>

## 01 · 中文录像 · [马尔可夫决策过程 I](https://www.bilibili.com/video/BV1ZaHfekEyL/)

上海交通大学 · 张伟楠\
第 3 讲 I · 21:33

先看状态怎样转移，再看决策。把动作固定，画出夹爪滑落后返回哪一个状态。

<a name="r02"></a>

## 02 · 中文慕课 · [人工智能原理](https://www.icourse163.org/course/PKU-1002188003)

北京大学 · 王文敏 · 中国大学 MOOC\
11.3 强化学习，2.2–2.4 智能体

第 1 周先看 2.2–2.4 的智能体、任务环境和结构。进入第二章时看 11.3，分清观测、动作与奖励。

<a name="r03"></a>

## 03 · 中文慕课 · [强化学习的数学原理](https://www.icourse163.org/course/XHUN-1470436188)

西湖大学 · 赵世钰 · 中国大学 MOOC\
第 1 课 Part 1–2，第 2 课 Part 1、2、5

按状态、策略、状态价值、贝尔曼方程的次序读。用抓取的三个状态替换课中的例子。

<a name="r04"></a>

## 04 · 教材 · [动手学强化学习](https://hrl.boyuai.com/chapter/1/%E9%A9%AC%E5%B0%94%E5%8F%AF%E5%A4%AB%E5%86%B3%E7%AD%96%E8%BF%87%E7%A8%8B/#33-%E9%A9%AC%E5%B0%94%E5%8F%AF%E5%A4%AB%E5%A5%96%E5%8A%B1%E8%BF%87%E7%A8%8B)

张伟楠、沈键、俞勇 · 中文在线版\
第 3 章 §3.3–3.4

先从 §3.4 的决策过程找出动作，再回到 §3.3。固定策略后，哪些转移概率可以合并？

<a name="r05"></a>

## 05 · 英文录像 · [CS234 · Given a Model of the World](https://www.youtube.com/watch?v=E3f2Camj0Is)

Stanford University · Emma Brunskill · 2019 冬季\
Lecture 2 · 1:13:36 · 策略评价与改进

第 3 周看状态、奖励和折扣。第 4 周从 23:19 看贝尔曼方程，想深入时再看策略迭代。

[13:05 马尔可夫奖励过程](https://www.youtube.com/watch?v=E3f2Camj0Is&t=785s) · [14:37 回报与价值](https://www.youtube.com/watch?v=E3f2Camj0Is&t=877s) · [16:32 折扣因子](https://www.youtube.com/watch?v=E3f2Camj0Is&t=992s) · [23:19 贝尔曼方程](https://www.youtube.com/watch?v=E3f2Camj0Is&t=1399s) · [50:48 策略迭代](https://www.youtube.com/watch?v=E3f2Camj0Is&t=3048s)

<a name="r06"></a>

## 06 · 讲义 · [CS234 · Reinforcement Learning](https://web.stanford.edu/class/cs234/slides/lecture1pre.pdf#page=34)

Stanford University · 2026 冬季\
第 1 讲，第 30–36、48–57、60 页

先看智能体和环境怎样交互，再用火星车的例子区分回报与状态价值。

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

从目录选择 Agents、MDPs 或 Reinforcement Learning，对照折扣、Q 学习与探索。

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

## 12 · 论文 · [SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model](https://arxiv.org/pdf/2610.28480#page=4)

Liao 等 · 加州大学伯克利分校 · 2026\
预印本，第 4 页图 2，§3.1–3.3

先看训练循环。拟合世界模型与利用世界模型更新策略时，哪些参数分别保持不变？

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

第 4 周先听 Transformer 和语言建模。选读强化学习项目时再看 OpenRL。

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

先看 1:00:47–1:02:25，分清词元、编号和分词器。再看 1:16:13–1:17:08，追踪字节对编码如何按顺序合并片段，并检查解码结果。

[1:00:32 分词部分导入](https://www.youtube.com/watch?v=SQ3fZ1sAqXI&t=3632s) · [1:00:47 从文本到整数](https://www.youtube.com/watch?v=SQ3fZ1sAqXI&t=3647s) · [1:01:07 编码与解码](https://www.youtube.com/watch?v=SQ3fZ1sAqXI&t=3667s) · [1:02:03 空格也是词元的一部分](https://www.youtube.com/watch?v=SQ3fZ1sAqXI&t=3723s) · [1:16:13 字节对编码演示](https://www.youtube.com/watch?v=SQ3fZ1sAqXI&t=4573s)

<a name="r19"></a>

## 19 · 论文 · [Improving language understanding by generative pre-training](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf#page=3)

Radford, A., Narasimhan, K., Salimans, T., and Sutskever, I. (2018) · OpenAI technical report\
§3.1 式 (1)

圈出当前真实词元和之前的上下文，解释为什么训练时可以算损失。

<a name="r20"></a>

## 20 · 讲义 · [CS224N · Natural Language Processing with Deep Learning](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture04-rnnlm.pdf#page=3)

Stanford University · 2026 冬季\
第 4 讲第 3–4 页，另读第 3、5、7、10 讲

对照下一词元预测和整句概率。先看语言模型，再查注意力和 Transformer。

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

Chi, C., Xu, Z., Feng, S., et al. (2024) · The International Journal of Robotics Research\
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
§1.1、图 1.2、§1.2.1 · 预印本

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
图 1、表 1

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
图 1、图 2、表 3、表 6

限定到表 3 的移动操作两行，检查干扰条件和由人提供的信息。

<a name="r38"></a>

## 38 · 英文录像 · [Agentic AI · LLM Agent Evaluations & Project Overview](https://www.youtube.com/watch?v=VfOA2a0dj4w)

UC Berkeley · RDI\
2025 秋季 · 评测与项目设计 · 1:34:22

先看评测类型与案例。课程项目说明可留到第 8 周。配合 [伯克利 CS294-196](#r51) 的评测讲义，分别定义整项任务的完成率、调用开销和失败类型。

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

<a name="r54"></a>

## 54 · 中文录像 · [强化学习简介 I](https://www.bilibili.com/video/BV1jUHdePEUZ/)

上海交通大学 · 张伟楠\
第 1 讲 I · 35:34

从应用里辨认智能体和环境。记住一个当前动作会影响后续选择的例子。

<a name="r55"></a>

## 55 · 英文录像 · [CS234 · Introduction](https://www.youtube.com/watch?v=FgzM3zpZ55o)

Stanford University · Emma Brunskill · 2019 冬季\
第 1 讲 · 1:05:53

对照取餐具的例子，分别写出机器人能看见什么、能改变什么和任务目标。

[02:20 一连串决策的奖励](https://www.youtube.com/watch?v=FgzM3zpZ55o&t=140s) · [23:02 序贯决策](https://www.youtube.com/watch?v=FgzM3zpZ55o&t=1382s) · [24:42 机器人取餐具](https://www.youtube.com/watch?v=FgzM3zpZ55o&t=1482s)

<a name="r56"></a>

## 56 · 讲义 · [CS234 · Markov Decision Processes](https://web.stanford.edu/class/cs234/slides/lecture2pre.pdf#page=8)

Stanford University\
第 2 讲，第 7–12、19–21、33–35 页

第 11 页说明固定策略为何得到 MRP。再看策略迭代和价值迭代各自更新的量。

<a name="r57"></a>

## 57 · 英文录像 · [CS234 · Model-Free Policy Evaluation](https://www.youtube.com/watch?v=dRIhrn8cc9w)

Stanford University · Emma Brunskill · 2019 冬季\
第 3 讲 · 1:13:09

拿同一段轨迹比较蒙特卡洛和时序差分。标出哪种更新在任务结束前就能进行。

[15:27 首次访问蒙特卡洛](https://www.youtube.com/watch?v=dRIhrn8cc9w&t=927s) · [37:35 蒙特卡洛小结](https://www.youtube.com/watch?v=dRIhrn8cc9w&t=2255s) · [39:40 时序差分](https://www.youtube.com/watch?v=dRIhrn8cc9w&t=2380s) · [56:30 三种估值方法](https://www.youtube.com/watch?v=dRIhrn8cc9w&t=3390s)

<a name="r58"></a>

## 58 · 讲义 · [CS234 · Model-Free Policy Evaluation](https://web.stanford.edu/class/cs234/slides/lecture3pre.pdf#page=10)

Stanford University\
第 3 讲，第 10–13、31–34 页

找到两个更新目标，区分完整回报和只看一步后接上估计值的做法。

<a name="r59"></a>

## 59 · 英文录像 · [CS234 · Model Free Control](https://www.youtube.com/watch?v=j080VBVGkfQ)

Stanford University · Emma Brunskill · 2019 冬季\
第 4 讲 · 1:17:46

观察探索时实际做的动作，再找出 Q 学习在更新目标里采用的动作。

[13:46 探索策略](https://www.youtube.com/watch?v=j080VBVGkfQ&t=826s) · [52:32 SARSA](https://www.youtube.com/watch?v=j080VBVGkfQ&t=3152s) · [58:47 SARSA 与 Q 学习](https://www.youtube.com/watch?v=j080VBVGkfQ&t=3527s)

<a name="r60"></a>

## 60 · 讲义 · [CS234 · Model Free Control and Function Approximation](https://web.stanford.edu/class/cs234/slides/lecture4pre.pdf#page=35)

Stanford University\
第 4 讲，第 18–19、35–36、63–66 页

先看 ε 贪心，再看 Q 表的一次更新。后半部分比较经验回放与固定目标的作用。

<a name="r61"></a>

## 61 · 英文录像 · [CS224R · Q-Learning](https://www.youtube.com/watch?v=-7kv6jf0isQ)

Stanford University · 2025 春季\
第 6 讲 · 1:01:40

先找出一条经验记录的四个量，再看经验池中的记录怎样被重复利用。

[16:48 Q 学习的步骤](https://www.youtube.com/watch?v=-7kv6jf0isQ&t=1008s) · [29:58 收集经验](https://www.youtube.com/watch?v=-7kv6jf0isQ&t=1798s) · [33:50 经验回放](https://www.youtube.com/watch?v=-7kv6jf0isQ&t=2030s) · [40:52 目标网络](https://www.youtube.com/watch?v=-7kv6jf0isQ&t=2452s)

<a name="r62"></a>

## 62 · 英文录像 · [CS224R · Policy Gradients](https://www.youtube.com/watch?v=KCAOXd4IO9o)

Stanford University · 2025 春季\
第 3 讲 · 1:02:37

先看一个动作的概率为什么上升，再看减去基线怎样区分表现好坏。

[02:12 策略梯度](https://www.youtube.com/watch?v=KCAOXd4IO9o&t=132s) · [15:26 基本算法](https://www.youtube.com/watch?v=KCAOXd4IO9o&t=926s) · [21:30 更新方向](https://www.youtube.com/watch?v=KCAOXd4IO9o&t=1290s) · [37:23 引入基线](https://www.youtube.com/watch?v=KCAOXd4IO9o&t=2243s)

<a name="r63"></a>

## 63 · 英文录像 · [CS224R · Actor-Critic Methods](https://www.youtube.com/watch?v=oejFZShW9hU)

Stanford University · 2025 春季\
第 4 讲 · 1:03:30

分别追踪演员的动作分布与评论家的价值估计。再看两者如何通过优势相连。

[03:22 演员与评论家](https://www.youtube.com/watch?v=oejFZShW9hU&t=202s) · [12:04 两个网络的分工](https://www.youtube.com/watch?v=oejFZShW9hU&t=724s) · [18:23 优势估计](https://www.youtube.com/watch?v=oejFZShW9hU&t=1103s) · [21:59 算法结构](https://www.youtube.com/watch?v=oejFZShW9hU&t=1319s)

<a name="r64"></a>

## 64 · 讲义 · [CS224R · Actor Critic Methods](https://cs224r.stanford.edu/slides/04_cs224r_actor_critic_2026.pdf#page=6)

Stanford University\
第 4 讲，第 6–10、14–17、22 页

先辨认 V、Q 和优势，再看如何估计基线。

<a name="r65"></a>

## 65 · 英文录像 · [CS224R · Off-Policy Actor Critic](https://www.youtube.com/watch?v=cRGKc-nAWho)

Stanford University · 2025 春季\
第 5 讲 · 1:09:21

从 06:06 了解 PPO 的动机。重点看 31:34 的截断和 42:08 的完整算法。

[06:06 PPO 的动机](https://www.youtube.com/watch?v=cRGKc-nAWho&t=366s) · [31:34 概率比截断](https://www.youtube.com/watch?v=cRGKc-nAWho&t=1894s) · [37:46 优势估计](https://www.youtube.com/watch?v=cRGKc-nAWho&t=2266s) · [42:08 完整算法](https://www.youtube.com/watch?v=cRGKc-nAWho&t=2528s)

<a name="r66"></a>

## 66 · 讲义 · [CS224R · Proximal Policy Optimization](https://cs224r.stanford.edu/slides/05_cs224r_offpolicy_actor_critic_2026.pdf#page=12)

Stanford University\
第 5 讲，第 12–14 页

对照更新目标和采样步骤。找出同一批次内哪些量保持不变。

<a name="r67"></a>

## 67 · 论文 · [Proximal Policy Optimization Algorithms](https://arxiv.org/pdf/1707.06347#page=3)

Schulman 等 · 2017\
第 3 节，图 1、式（7），第 5 页算法 1

先分清正负优势的两幅图，再核对旧策略何时刷新。

<a name="r68"></a>

## 68 · 教材 · [动手学强化学习 · PPO 算法](https://hrl.boyuai.com/chapter/2/ppo%E7%AE%97%E6%B3%95/)

张伟楠等\
第 12 章 §12.3–12.4

先读截断目标，选读代码。对照新旧策略如何计算同一个动作的概率。

<a name="r69"></a>

## 69 · 英文录像 · [CS224R · Model-Based RL](https://www.youtube.com/watch?v=PvqyGnOirgA)

Stanford University · 2025 春季\
第 11 讲 · 1:13:20

区分两次学习。先学动作的后果，再利用预测来改善动作。

[04:49 模型学习概述](https://www.youtube.com/watch?v=PvqyGnOirgA&t=289s) · [05:52 学习动力学](https://www.youtube.com/watch?v=PvqyGnOirgA&t=352s) · [20:05 通过预测反向传播](https://www.youtube.com/watch?v=PvqyGnOirgA&t=1205s) · [43:23 分布偏移](https://www.youtube.com/watch?v=PvqyGnOirgA&t=2603s)

<a name="r70"></a>

## 70 · 讲义 · [CS224R · Model-Based Reinforcement Learning](https://cs224r.stanford.edu/slides/11_cs224r_mbrl_2026.pdf#page=10)

Stanford University\
第 11 讲，第 4、10、12–14 页

先看第 4 页区分在线、离线与同策略、异策略。再标出真实转移和模型预测的转移，检查哪些错误会随预测步数累积。

<a name="r71"></a>

## 71 · 项目演示 · [SuperMimic · 世界模型与仿真器对照](https://supermimic.github.io/#closer)

UC Berkeley · 2026\
A closer look · Slippery floor

切换三种情形。观察策略关闭、开启，以及急停时地面变滑对预测的影响。

<a name="r72"></a>

## 72 · 中文录像 · [基于模型的深度强化学习 I](https://www.bilibili.com/video/BV199pzeUEg9/)

上海交通大学 · 张伟楠\
第 11 讲 I · 18:57

先看如何学习状态转移，再区分模型的预测误差与策略的任务回报。

<a name="r73"></a>

## 73 · 中文录像 · [参数化的值函数和策略 I](https://www.bilibili.com/video/BV1RBHfeqEHo/)

上海交通大学 · 张伟楠\
第 8 讲 I · 43:36

思考神经网络的输出是动作的价值，还是选择动作的概率。

<a name="r74"></a>

## 74 · 中文录像 · [深度强化学习价值方法 I](https://www.bilibili.com/video/BV1DtpeewESC/)

上海交通大学 · 张伟楠\
第 9 讲 I · 29:27

辨认输入、各动作的估值及其训练目标。

<a name="r75"></a>

## 75 · 讲义 · [CS224R · Policy Gradients](https://cs224r.stanford.edu/slides/03_cs224r_policy_gradients_2026.pdf#page=12)

Stanford University\
第 3 讲，第 12–19 页

先看一条轨迹对动作概率的影响，推导留作选读。

<a name="r76"></a>

## 76 · 英文录像 · [CS231n · Attention and Transformers](https://www.youtube.com/watch?v=RQowiOF_FvQ)

Stanford University · 2025 春季\
第 8 讲 · 1:06:31

看一个位置怎样选取其他位置的信息，再看多个注意力头如何并行工作。

[07:14 注意力的动机](https://www.youtube.com/watch?v=RQowiOF_FvQ&t=434s) · [29:25 缩放点积](https://www.youtube.com/watch?v=RQowiOF_FvQ&t=1765s) · [38:40 键与值](https://www.youtube.com/watch?v=RQowiOF_FvQ&t=2320s) · [42:05 交叉注意力与自注意力](https://www.youtube.com/watch?v=RQowiOF_FvQ&t=2525s) · [50:52 掩码](https://www.youtube.com/watch?v=RQowiOF_FvQ&t=3052s) · [55:26 多头注意力](https://www.youtube.com/watch?v=RQowiOF_FvQ&t=3326s) · [1:02:00 Transformer 结构](https://www.youtube.com/watch?v=RQowiOF_FvQ&t=3720s)

<a name="r77"></a>

## 77 · 讲义 · [CS231n · Attention and Transformers](https://cs231n.stanford.edu/slides/2025/lecture_8.pdf#page=48)

Stanford University · 2025 春季\
第 8 讲，第 48–51、86–89 页

前四页依次给出查询、匹配、归一化和加权求和。第 89 页把它们放回一个 Transformer 模块。

<a name="r78"></a>

## 78 · 英文录像 · [CS231n · Generative Models 1](https://www.youtube.com/watch?v=zbHXQRUNlH0)

Stanford University · 2025 春季\
第 13 讲 · 1:12:30

从 32:34 看到 42:51，理解语言模型如何逐步给整句话分配概率。

[32:34 自回归生成](https://www.youtube.com/watch?v=zbHXQRUNlH0&t=1954s) · [35:00 文本与最大似然](https://www.youtube.com/watch?v=zbHXQRUNlH0&t=2100s)

<a name="r79"></a>

## 79 · 讲义 · [CS231n · Autoregressive Models](https://cs231n.stanford.edu/slides/2025/lecture_13.pdf#page=48)

Stanford University · 2025 春季\
第 13 讲，第 48–56 页

以文本为例，把一串词元的概率拆成一连串下一词元预测。

<a name="r80"></a>

## 80 · 讲义 · [CS231n · Diffusion Models](https://cs231n.stanford.edu/slides/2025/lecture_14.pdf#page=38)

Stanford University · 2025 春季\
第 14 讲，第 38–41 页

用分布图对照随机噪声与训练数据，先把握生成的方向。

<a name="r81"></a>

## 81 · 讲义 · [CS224R · RL for Vision-Language-Action Models](https://cs224r.stanford.edu/slides/17_cs224r_rl_vlas_2026.pdf#page=5)

Stanford University · 2026 春季\
第 17 讲，第 5–6 页

辨认输入中的图片和指令，再找出模型输出的动作表示。

<a name="r82"></a>

## 82 · 讲义 · [CS224R · Imitation Learning](https://cs224r.stanford.edu/slides/02_cs224r_imitation_2026.pdf#page=11)

Stanford University · 2026 春季\
第 2 讲，第 11–14、19 页

为什么有多种可行抓法时，取动作的平均值可能失败？比较逐步预测和整段预测。

<a name="r83"></a>

## 83 · 英文录像 · [CS224R · Imitation Learning](https://www.youtube.com/watch?v=WxRDyObrm_M)

Stanford University · 2025 春季\
第 2 讲 · 1:07:05

先看模仿一个动作的困难，再比较能保留多种动作选择的生成方法。

[04:12 行为克隆](https://www.youtube.com/watch?v=WxRDyObrm_M&t=252s) · [07:28 简单模仿的局限](https://www.youtube.com/watch?v=WxRDyObrm_M&t=448s) · [14:40 多种可行动作](https://www.youtube.com/watch?v=WxRDyObrm_M&t=880s) · [21:07 生成模型的选择](https://www.youtube.com/watch?v=WxRDyObrm_M&t=1267s)

<a name="r84"></a>

## 84 · 英文录像 · [CS294-196 · Agentic AI Frameworks & AutoGen](https://www.youtube.com/watch?v=OOdtmCMSOo4)

UC Berkeley · Chi Wang · 2024 秋季\
9 月 23 日 · 1:04:48

先看如何分工，再找出一个参与者发出消息、另一个参与者作出回应的例子。

[10:51 多智能体编程](https://www.youtube.com/watch?v=OOdtmCMSOo4&t=651s) · [20:39 AutoGen 框架](https://www.youtube.com/watch?v=OOdtmCMSOo4&t=1239s) · [28:59 应用案例](https://www.youtube.com/watch?v=OOdtmCMSOo4&t=1739s)

<a name="r85"></a>

## 85 · 讲义 · [CS294-196 · Agentic AI Frameworks & AutoGen](https://rdi.berkeley.edu/llm-agents-mooc/slides/autogen.pdf#page=13)

UC Berkeley · 2024 秋季\
第 13–15、20–24 页

看模型、工具和人如何通过消息协作。第 20 页先定义参与者，再组织对话。

<a name="r86"></a>

## 86 · 论文 · [AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation](https://arxiv.org/pdf/2308.08155#page=4)

Wu, Q., Bansal, G., Zhang, J., et al. (2023) · arXiv:2308.08155v2，会议版发表于 COLM 2024\
第 4 页图 2，第 24–25 页图 9–10、表 3，附录 D，应用 A3

对照角色分工和执行记录。助手究竟在第几步看到了碗，又在第几步把碗拿在手里？比较表 3 中两种方案的平均成功率。

<a name="r87"></a>

## 87 · 讲义 · [CS294-196 · A Brief History of LLM Agents](https://rdi.berkeley.edu/llm-agents/assets/llm_agent_history.pdf#page=20)

UC Berkeley · Shunyu Yao · 2024 秋季\
第 20–22、28–29 页

对照行动和观测。外部工具带回的信息如何改变下一步？

<a name="r88"></a>

## 88 · 英文录像 · [CS294-196 · Agents for Software Development](https://www.youtube.com/watch?v=f9L9Fkq-8K4)

UC Berkeley · Graham Neubig · 2024 秋季\
10 月 14 日 · 1:00:41

重点看调试循环。用一次失败的测试说明工具结果如何改变修改方案。

[15:06 SWE-bench](https://www.youtube.com/watch?v=f9L9Fkq-8K4&t=906s) · [22:32 可用的操作](https://www.youtube.com/watch?v=f9L9Fkq-8K4&t=1352s) · [25:55 编辑工具](https://www.youtube.com/watch?v=f9L9Fkq-8K4&t=1555s) · [50:23 调试循环](https://www.youtube.com/watch?v=f9L9Fkq-8K4&t=3023s) · [55:14 最小权限](https://www.youtube.com/watch?v=f9L9Fkq-8K4&t=3314s)

<a name="r89"></a>

## 89 · 讲义 · [CS294-196 · Agents for Software Development](https://rdi.berkeley.edu/llm-agents-mooc/slides/neubig24softwareagents.pdf#page=23)

UC Berkeley · Graham Neubig · 2024 秋季\
第 23–26 页

看文件搜索、定位、修改对应的操作与返回结果。

<a name="r90"></a>

## 90 · 论文 · [SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](https://arxiv.org/pdf/2405.15793#page=4)

Yang 等 · NeurIPS 2024\
第 4 页，§3

读一轮查看文件、编辑和接收反馈的记录，分清模型看到的内容与真正提交的改动。

<a name="r91"></a>

## 91 · 英文录像 · [Connecting Robotics and Foundation Models](https://www.youtube.com/watch?v=wnPNRh-jtZM)

Stanford University · Brian Ichter\
Stanford Seminar · 47:51

重点看机器人如何选择有用且可执行的技能，以及执行中如何补充信息。

[16:54 工具与导航](https://www.youtube.com/watch?v=wnPNRh-jtZM&t=1014s) · [18:05 交互决策](https://www.youtube.com/watch?v=wnPNRh-jtZM&t=1085s) · [19:06 代码与机器人](https://www.youtube.com/watch?v=wnPNRh-jtZM&t=1146s)

<a name="r92"></a>

## 92 · 英文录像 · [Robot Learning · Unlocking Scalable Robot Learning in the Real World](https://www.youtube.com/watch?v=vDeuS7V1VqY)

Montreal Robotics · Karl Pertsch\
2025 · 机器人学习课程 · 1:48:16

从 27:08 进入 VLA，再看动作标记化。尝试在 OpenVLA 图 2 上标出动作的编码和还原。

[27:08 视觉语言动作模型](https://www.youtube.com/watch?v=vDeuS7V1VqY&t=1628s) · [34:07 动作标记化](https://www.youtube.com/watch?v=vDeuS7V1VqY&t=2047s) · [49:17 动作解码](https://www.youtube.com/watch?v=vDeuS7V1VqY&t=2957s)

<a name="r93"></a>

## 93 · 讲义 · [CS329Z · Frameworks & Orchestration](https://web.stanford.edu/class/cs329z/slides/lecture05.pdf#page=80)

Stanford University · 2026 秋季\
第 5 讲，第 80–81、125 页

模型每次只决定下一步。对照框架负责保留的状态和执行的操作。

<a name="r94"></a>

## 94 · 论文 · [π*₀.₆ · A VLA That Learns From Experience](https://arxiv.org/pdf/2511.14759#page=1)

Physical Intelligence · 2025\
第 1 页图 1

对照预训练、部署和再训练。找出人类纠正、价值估计和策略更新之间的关系。

<a name="r95"></a>

## 95 · 英文录像 · [CS224R · Off-Policy Actor Critic — SAC](https://www.youtube.com/watch?v=cRGKc-nAWho)

Stanford University · 2025 春季\
第 5 讲 · 1:09:21

先看回放池怎样复用旧样本，再看熵如何加入目标。最后两分钟的对照能帮助区分 PPO 和 SAC。

[47:42 经验回放](https://www.youtube.com/watch?v=cRGKc-nAWho&t=2862s) · [58:53 估计 SAC 的 Q 目标](https://www.youtube.com/watch?v=cRGKc-nAWho&t=3533s) · [1:04:34 SAC](https://www.youtube.com/watch?v=cRGKc-nAWho&t=3874s) · [1:05:52 比较 SAC 和 PPO](https://www.youtube.com/watch?v=cRGKc-nAWho&t=3952s)

<a name="r96"></a>

## 96 · 讲义 · [CS224R · Off-Policy Actor Critic](https://cs224r.stanford.edu/slides/05_cs224r_offpolicy_actor_critic_2026.pdf#page=23)

Stanford University · 2026 春季\
第 5 讲，第 23–25、30 页

找出两套 Q 值、回放池与策略各自的更新位置。

<a name="r97"></a>

## 97 · 论文 · [Soft Actor-Critic Algorithms and Applications](https://arxiv.org/pdf/1812.05905#page=8)

Haarnoja 等 · 2018\
第 8 页算法 1

先追踪一条经验什么时候存入、什么时候取出，再看两个 Q 网络与温度参数的作用。

<a name="r98"></a>

## 98 · 教材 · [动手学强化学习 · SAC 算法](https://hrl.boyuai.com/chapter/2/sac%E7%AE%97%E6%B3%95/)

张伟楠、沈键、俞勇 · 中文在线版\
第 14 章 §14.2、§14.4

先看最大熵的直觉，再看经验回放和两套 Q 网络。连续动作的推导可以后读。

<a name="r99"></a>

## 99 · 英文录像 · [CME295 · Reinforcement Learning with LLMs](https://www.youtube.com/watch?v=3Vaj0Oka_t4)

Stanford University · 2026 秋季\
第 4 讲 · 1:43:26

听懂每组回答怎样得到比较基准，再找出组内得分相同的例子。

[40:34 PPO](https://www.youtube.com/watch?v=3Vaj0Oka_t4&t=2434s) · [1:07:29 GRPO](https://www.youtube.com/watch?v=3Vaj0Oka_t4&t=4049s) · [1:09:42 对照 PPO 和 GRPO](https://www.youtube.com/watch?v=3Vaj0Oka_t4&t=4182s) · [1:18:25 组内比较的局限](https://www.youtube.com/watch?v=3Vaj0Oka_t4&t=4705s)

<a name="r100"></a>

## 100 · 论文 · [DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models](https://arxiv.org/pdf/2402.03300#page=13)

Shao 等 · 2024\
第 13 页图 4、第 14 页算法 1

图中 PPO 的价值模型在 GRPO 中换成了什么？用同一题四次回答的例子解释。

<a name="r101"></a>

## 101 · 实践文档 · [Agent Skills · Specification](https://agentskills.io/specification)

Agent Skills\
SKILL.md · name、description、正文

先看名称和描述如何说明适用范围，再看正文怎样写可执行的步骤。

<a name="r102"></a>

## 102 · 讲义 · [CS329Z · Memory & Context](https://web.stanford.edu/class/cs329z/slides/lecture07.pdf#page=13)

Stanford University · 2026 秋季\
第 7 讲，第 13、17 页

区分模型当前能看到的内容和保存在外部、需要检索的信息。

<a name="r103"></a>

## 103 · 讲义 · [CS329Z · Tool Use](https://web.stanford.edu/class/cs329z/slides/lecture04.pdf#page=50)

Stanford University · 2026 秋季\
第 4 讲，第 50、67 页

对照工具的参数定义与错误信息。模型怎样知道应该改哪一个参数？

<a name="r104"></a>

## 104 · 讲义 · [CS329Z · Agent Design](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf#page=33)

Stanford University · 2026 秋季\
第 6 讲，第 33–34、80 页

看 ReAct 的动作与观测交替，再看程序怎样管理循环。

<a name="r105"></a>

## 105 · 论文 · [Voyager: An Open-Ended Embodied Agent with Large Language Models](https://arxiv.org/pdf/2305.16291#page=4)

Wang 等 · 2023\
第 2 页图 2、第 4 页图 4

留意新代码怎样经反馈验证，再以技能的形式供以后的任务检索。

<a name="r106"></a>

## 106 · 论文 · [Language Models are Few-Shot Learners](https://arxiv.org/pdf/2005.14165#page=4)

Brown 等 · NeurIPS 2020\
第 3 页图 1.1、第 4 页图 1.2、第 6–7 页图 2.1

比较同一个模型在提示里收到零个、一个和多个例子时的表现。留意变的是输入示例，模型参数保持不变。

<a name="r107"></a>

## 107 · 论文 · [DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning](https://arxiv.org/pdf/2501.12948#page=5)

DeepSeek-AI · 2025\
第 5 页表 2，训练方法见第 3 页

读一段模型发现错误、回头检查的例子。区分模型在一次回答中复核结果与智能体调用外部工具获得新证据。

<a name="r108"></a>

## 108 · 英文录像 · [CME295 · LLM Reasoning](https://www.youtube.com/watch?v=k5Fh-UgTuCo)

Stanford University · 2025 秋季\
第 6 讲 · 1:47:10

第一章先看推理模型。第二章学完优势估计，再回来看 GRPO 和 DeepSeek-R1 的训练。

[12:43 推理模型](https://www.youtube.com/watch?v=k5Fh-UgTuCo&t=763s) · [57:44 GRPO](https://www.youtube.com/watch?v=k5Fh-UgTuCo&t=3464s) · [1:06:03 对照 GRPO 和 PPO](https://www.youtube.com/watch?v=k5Fh-UgTuCo&t=3963s) · [1:29:38 DeepSeek-R1](https://www.youtube.com/watch?v=k5Fh-UgTuCo&t=5378s)

<a name="r109"></a>

## 109 · 教材 · [动手学深度学习 · softmax 回归](https://zh.d2l.ai/chapter_linear-classification/softmax-regression.html#sec-softmax-operation)

Aston Zhang 等 · 中文在线版\
第 3 章，softmax 运算、损失函数与信息论基础

给两个候选词元各一个分数，先把分数变成概率，再看正确词元的概率怎样影响交叉熵。

<a name="r110"></a>

## 110 · 课程课件 · [Agents and Search](https://enyandai.github.io/embodied-agents-guide/media/aiaa5032/week-04.pdf)

戴恩炎 · 香港科技大学（广州）\
AIAA5032 · 第 4 周 · 完整 PDF，共 78 页

从送货机器人的传感器、行动和任务目标入手，再看同一条路况信息如何改变下一步选择。

<a name="r111"></a>

## 111 · 课程课件 · [Markov Decision Processes](https://enyandai.github.io/embodied-agents-guide/media/aiaa5032/week-05.pdf)

戴恩炎 · 香港科技大学（广州）\
AIAA5032 · 第 5 周 · 完整 PDF，共 72 页

先读格子世界的状态转移，再读奖励如何改变路径。固定策略和寻找最优策略时，贝尔曼方程的写法有何不同？

<a name="r112"></a>

## 112 · 课程课件 · [Reinforcement Learning](https://enyandai.github.io/embodied-agents-guide/media/aiaa5032/week-06.pdf)

戴恩炎 · 香港科技大学（广州）\
AIAA5032 · 第 6 周 · 完整 PDF，共 161 页

用一组连续的训练轨迹比较蒙特卡洛与时序差分，再看 Q 学习、演员–评论家、PPO 和 GRPO 各自怎样改进决策。

<a name="r113"></a>

## 113 · 课程课件 · [Machine Learning Foundations](https://enyandai.github.io/embodied-agents-guide/media/aiaa5032/week-07.pdf)

戴恩炎 · 香港科技大学（广州）\
AIAA5032 · 第 7 周 · 完整 PDF，共 96 页

以回归为例，沿损失曲面读懂梯度、学习率和批大小，再回到策略更新。

<a name="r114"></a>

## 114 · 课程课件 · [Classical ML and MLP](https://enyandai.github.io/embodied-agents-guide/media/aiaa5032/week-08.pdf)

戴恩炎 · 香港科技大学（广州）\
AIAA5032 · 第 8 周 · 完整 PDF，共 72 页

追踪多层感知机的输入、隐藏层和输出。最后一段把分数变成概率，并说明怎样给预测误差打分。

<a name="r115"></a>

## 115 · 课程课件 · [Deep Learning](https://enyandai.github.io/embodied-agents-guide/media/aiaa5032/week-09.pdf)

戴恩炎 · 香港科技大学（广州）\
AIAA5032 · 第 9 周 · 完整 PDF，共 144 页

跟着计算图手算一次前向传播和反向传播。再看优化器如何用一批样本更新权重。

<a name="r116"></a>

## 116 · 课程课件 · [Attention and Transformers](https://enyandai.github.io/embodied-agents-guide/media/aiaa5032/week-10.pdf)

戴恩炎 · 香港科技大学（广州）\
AIAA5032 · 第 10 周 · 完整 PDF，共 120 页

先看图像描述中注意力的变化，再把查询、键、值和矩阵运算对应起来，最后读完整的 Transformer 模块。

<a name="r117"></a>

## 117 · 课程课件 · [Generative Models](https://enyandai.github.io/embodied-agents-guide/media/aiaa5032/week-11.pdf)

戴恩炎 · 香港科技大学（广州）\
AIAA5032 · 第 11 周 · 完整 PDF，共 165 页

对照图像与文本的生成顺序。扩散部分分别给出了训练去噪器和采样的过程。

<a name="r118"></a>

## 118 · 课程课件 · [Large Language Models and AI Safety](https://enyandai.github.io/embodied-agents-guide/media/aiaa5032/week-12.pdf)

戴恩炎 · 香港科技大学（广州）\
AIAA5032 · 第 12 周 · 完整 PDF，共 121 页

从条件概率、提示与上下文学习，读到视觉语言动作模型。末尾的机器人案例可与第一章的抓取录像对照。

<a name="r119"></a>

## 119 · 课程课件 · [From Tool Use to Skills](https://enyandai.github.io/embodied-agents-guide/media/aiaa5032/tool-use-to-skills.pdf)

课程补充讲义\
工具调用与技能 · 完整 PDF，共 23 页

以 Claude Code 为例，逐步跟踪模型提出请求、宿主执行、返回结果的过程，再看怎样加载一项技能。

<a name="r120"></a>

## 120 · 实践文档 · [How Claude Code works](https://code.claude.com/docs/en/how-claude-code-works#the-agentic-loop)

Anthropic · Claude Code Docs\
The agentic loop · Models · Tools

沿着一次程序修复，区分模型选择的操作、工具真正做的事和测试提供的证据。

<a name="r121"></a>

## 121 · 实践文档 · [Extend Claude with skills](https://code.claude.com/docs/en/skills)

Anthropic · Claude Code Docs\
技能说明、调用方式及配套脚本

了解如何把反复使用的说明和脚本放在一起，按任务需要加载。

<a name="r122"></a>

## 122 · 论文 · [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://arxiv.org/pdf/2201.11903#page=1)

Wei 等 · NeurIPS 2022\
第 1–3 页，图 1 与方法介绍

比较两种提示示例，留意在给出答案之前增加了哪些可核查的中间步骤。

<a name="r123"></a>

## 123 · 论文 · [Language Models Don’t Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting](https://arxiv.org/pdf/2305.04388#page=1)

Turpin 等 · NeurIPS 2023\
第 1–4 页，动机与实验设计

对比模型给出的解释与真正影响输出的因素，理解为何还需要外部证据。
<a name="r124"></a>

## 124 · 实践文档 · [Codex Cloud](https://developers.openai.com/codex/cloud/)

OpenAI · ChatGPT Learn\
Run coding tasks in the cloud

阅读云端任务的工作区、代码变更和测试结果。对照本地调试，找出哪些证据必须由工具运行后提供。

<a name="r125"></a>

## 125 · 实践文档 · [Unrolling the Codex agent loop](https://openai.com/index/unrolling-the-codex-agent-loop/)

OpenAI · Engineering\
2026 年 1 月 · Agent loop 与工具调用

跟踪一条请求怎样从用户到达模型，程序如何执行工具，并把结果送回模型。对照运行框架与模型各自承担的职责。

<a name="r126"></a>

## 126 · 论文 · [Reflexion: Language Agents with Verbal Reinforcement Learning](https://arxiv.org/pdf/2303.11366#page=4)

Shinn 等 · NeurIPS 2023\
第 3–5 页，第 4 页图 2、算法 1

沿着一次失败的记录，找出谁评价结果、谁把评价写成经验、下一轮从哪里读回这段经验。

<a name="r127"></a>

## 127 · 论文 · [An LLM Compiler for Parallel Function Calling](https://arxiv.org/pdf/2312.04511#page=4)

Kim 等 · ICML 2024\
第 4–5 页，§3.1–3.4，图 2

对照两次独立查询和依赖它们的计算，找出规划器、任务调度模块与执行器各自负责的步骤。再看中间结果何时会触发重新规划。


<a name="r128"></a>

## 128 · 讲义 · [CS336 · Building a Transformer LM](https://cdn.jsdelivr.net/gh/stanford-cs336/assignment1-basics@spring2025/cs336_spring2025_assignment1_basics.pdf#page=11)

Stanford University · CS336 课程组 · 2025 春季\
作业 1 配套讲义 v1.0.6 · 第 5–8、10–11 页，§2.3–2.4、§2.6

先看第 11 页的小词表，把 the cat ate 的六个编号逐一译回片段。若不清楚哪些字母会合并，回到第 6–8 页看字节对编码的规则。

<a name="r129"></a>

## 129 · 论文 · [Training language models to follow instructions with human feedback](https://arxiv.org/pdf/2203.02155#page=3)

Ouyang, L., Wu, J., Jiang, X., et al. (2022) · Advances in Neural Information Processing Systems, 35\
第 3 页图 2、第 6 页 §3.1、第 8–9 页 §3.5

沿图 2 分别找出示范回答、人工排序和模型自己生成的回答。看清哪一步训练奖励模型，哪一步更新回答问题的策略。

<a name="r130"></a>

## 130 · 讲义 · [CS336 · Alignment and Reasoning RL](https://cdn.jsdelivr.net/gh/stanford-cs336/assignment5-alignment@spring2025/cs336_spring2025_assignment5_alignment.pdf#page=7)

Stanford University · CS336 课程组 · 2025 春季\
作业 5 配套讲义 v1.0.2 · 第 7–9 页算法 1、第 20–21 页算法 3

先在算法 1 中找出示范答案和交叉熵，再到算法 3 中找采样、评分和策略更新。两段程序都训练模型，答案的来源和计算损失的依据各是什么？

<a name="r131"></a>

## 131 · 论文 · [Learning Transferable Visual Models From Natural Language Supervision](https://arxiv.org/pdf/2103.00020#page=2)

Radford, A., Kim, J. W., Hallacy, C., et al. (2021) · ICML\
第 2 页图 1，第 3–4 页 §2.3

从 CLIP 图中的一批图文对出发，观察对角线上的匹配关系。再看右边如何把类别名称改写成文本提示，用同一套相似度对图像分类。

<a name="r132"></a>

## 132 · 论文 · [Visual Instruction Tuning](https://arxiv.org/pdf/2304.08485#page=4)

Liu, H., Li, C., Wu, Q., & Lee, Y. J. (2023) · NeurIPS\
第 4 页图 1，§4

顺着 LLaVA 的图像输入看，视觉特征如何经过投影进入语言模型。比较这条通路与用户指令的文本通路。

<a name="r133"></a>

## 133 · 论文 · [Set-of-Mark Prompting Unleashes Extraordinary Visual Grounding in GPT-4V](https://arxiv.org/pdf/2310.11441#page=1)

Yang, J., Zhang, H., Li, F., Zou, X., Li, C., & Gao, J. · arXiv:2310.11441\
第 1 页图 1，第 3–5 页图 2–5

图上的编号让模型可以指明它说的是哪个区域。观察编号与图像区域的对应关系，想一想怎样从二维区域得到机械臂坐标系中的目标位置。

<a name="r134"></a>

## 134 · 论文 · [ABot-AgentOS: A General Robotic Agent OS with Lifelong Multi-modal Memory](https://arxiv.org/pdf/2607.10350v3#page=6)

AMAP CV Lab, Alibaba Group (2026) · arXiv:2607.10350v3，预印本\
第 6–7 页图 1–2，第 9 页图 3，第 12 页图 4，第 15 页图 5

先在图 1 找到技能库、运行框架和记忆系统。在图 2 追踪验证失败后信息如何返回模型。在图 3 和图 4 对照保存记录与调用证据的区别。图 5 展示仿真评测场景。

<a name="r135"></a>

## 135 · 论文 · [Generative Agents: Interactive Simulacra of Human Behavior](https://arxiv.org/pdf/2304.03442#page=8)

Park, J. S., O’Brien, J., Cai, C. J., et al. (2023) · UIST\
第 8–10 页 §4，图 5–6

对照记忆流与检索出的记录。找出新近程度、重要性和相关性各自在什么时候影响选择，观察选中的记录如何参与计划和反思。

<a name="r136"></a>

## 136 · 论文 · [Magentic-One: A Generalist Multi-Agent System for Solving Complex Tasks](https://arxiv.org/pdf/2411.04468#page=5)

Fourney, A., Bansal, G., Mozannar, H., et al. (2024) · Microsoft Research\
第 5–7 页图 2 与 §4

先分别读任务账本和进度账本的字段，再顺着实线与虚线找出何时委派下一项操作、何时返回外循环修订计划。

<a name="r137"></a>

## 137 · 论文 · [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/pdf/2005.11401#page=2)

Lewis 等 · NeurIPS 2020\
第 2 页图 1，第 2–4 页方法

看图中的检索器怎样选取候选文段，再看生成器如何利用这些文段。对照斯坦福 CS329Z 的检索增强生成讲义第 14–21 页。

<a name="r138"></a>

## 138 · 论文 · [Deep Reinforcement Learning in a Handful of Trials Using Probabilistic Dynamics Models](https://arxiv.org/pdf/1805.12114#page=2)

Chua 等 · NeurIPS 2018\
图 1 与算法 1

对照动态模型、轨迹采样和在线规划，留意系统每轮真正执行多少步。

<a name="r139"></a>

## 139 · 论文 · [Learning to Walk in Minutes Using Massively Parallel Deep Reinforcement Learning](https://arxiv.org/pdf/2109.11978#page=5)

Rudin 等 · CoRL 2021，PMLR 2022\
图 1–7 与附录 A

比较并行仿真的地形课程与实机测试，再到附录核对训练批次与奖励项。

<a name="r140"></a>

## 140 · 论文 · [Playing Atari with Deep Reinforcement Learning](https://arxiv.org/pdf/1312.5602#page=4)

Mnih 等 · 2013\
第 2–4 节、算法 1

从连续四帧构造输入，区分从回放池抽样和选择下一步动作。

<a name="r141"></a>

## 141 · 论文 · [Deep Reinforcement Learning with Double Q-Learning](https://arxiv.org/pdf/1509.06461#page=2)

van Hasselt 等 · AAAI 2016\
第 2 页与图 3

对照两个网络在选择动作和评估动作时各自使用的参数。

<a name="r142"></a>

## 142 · 论文 · [High-Dimensional Continuous Control Using Generalized Advantage Estimation](https://arxiv.org/pdf/1506.02438#page=10)

Schulman 等 · ICLR 2016\
第 3 节与图 2–4

横向比较不同轨迹长度的估计，再看不同任务对参数的敏感程度。

<a name="r143"></a>

## 143 · 论文 · [Asynchronous Methods for Deep Reinforcement Learning](https://arxiv.org/pdf/1602.01783#page=4)

Mnih 等 · ICML 2016\
第 4 节与算法 3

看并行工作进程怎样分别收集经验、计算策略和价值的更新。

<a name="r144"></a>

## 144 · 论文 · [Offline Reinforcement Learning · Tutorial, Review, and Perspectives on Open Problems](https://arxiv.org/pdf/2005.01643#page=2)

Levine 等 · 2020\
图 1 与第 2 节

对照三种数据来源，观察学习中的策略能否继续改变数据集。

<a name="r145"></a>

## 145 · 论文 · [Soft Actor-Critic · Off-Policy Maximum Entropy Deep Reinforcement Learning with a Stochastic Actor](https://arxiv.org/pdf/1801.01290#page=3)

Haarnoja 等 · ICML 2018\
第 3–5 节与第 6 节实验

读最大熵目标和软策略改进。与后续带温度调节的实现区分。

<a name="r146"></a>

## 146 · 论文 · [Addressing Function Approximation Error in Actor-Critic Methods](https://arxiv.org/pdf/1802.09477#page=4)

Fujimoto 等 · ICML 2018\
第 4 节与图 1

比较估计价值和实际回报之间的偏差，再看取两个估计中较小值的动机。

<a name="r147"></a>

## 147 · 论文 · [Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/pdf/1409.0473#page=6)

Bahdanau 等 · ICLR 2015\
第 3 节与图 3

按一个目标词读一行，观察模型在源句上分配的权重。

<a name="r148"></a>

## 148 · 论文 · [BERT · Pre-training of Deep Bidirectional Transformers for Language Understanding](https://arxiv.org/pdf/1810.04805#page=4)

Devlin 等 · NAACL 2019\
图 1、3 与第 3 节

对照双向编码器与从左到右的语言模型，注意同一位置能看到哪些词。

<a name="r149"></a>

## 149 · 论文 · [Neural Machine Translation of Rare Words with Subword Units](https://arxiv.org/pdf/1508.07909#page=4)

Sennrich 等 · ACL 2016\
第 3 节、算法 1 和表 1

从示例词表跟踪相邻符号合并，区分训练词表与使用词表。

<a name="r150"></a>

## 150 · 论文 · [SentencePiece · A simple and language independent subword tokenizer and detokenizer for Neural Text Processing](https://arxiv.org/pdf/1808.06226#page=2)

Kudo 与 Richardson · EMNLP 2018\
图 1 和第 2–3 节

从原始字符串追到子词与编号，再看如何把空格还原。

<a name="r151"></a>

## 151 · 论文 · [The Llama 3 Herd of Models](https://arxiv.org/pdf/2407.21783#page=6)

Llama Team · 2024\
第 3、4 节

读分词器、预训练数据组合和后训练流程。

<a name="r152"></a>

## 152 · 论文 · [Language Models are Unsupervised Multitask Learners](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf#page=3)

Radford 等 · OpenAI 2019\
第 2、3 节

从序列概率的分解出发，比较不同模型在预测下一个词时的差异。

<a name="r153"></a>

## 153 · 论文 · [Transformer Feed-Forward Layers Are Key-Value Memories](https://arxiv.org/pdf/2012.14913#page=2)

Geva 等 · EMNLP 2021\
第 2–4 节

结合论文的触发样本检查前馈层中单元响应的规律和限度。

<a name="r154"></a>

## 154 · 论文 · [On Layer Normalization in the Transformer Architecture](https://arxiv.org/pdf/2002.04745#page=2)

Xiong 等 · ICML 2020\
图 1、2

沿残差通路辨别层归一化在分支内部还是两条通路汇合之后。

<a name="r155"></a>

## 155 · 论文 · [High-Resolution Image Synthesis with Latent Diffusion Models](https://arxiv.org/pdf/2112.10752#page=5)

Rombach 等 · CVPR 2022\
图 3、5 和第 3.3 节

阅读图中的条件分支和去噪网络之间的交叉注意力路径。

<a name="r156"></a>

## 156 · 论文 · [Direct Preference Optimization · Your Language Model is Secretly a Reward Model](https://arxiv.org/pdf/2305.18290#page=2)

Rafailov 等 · NeurIPS 2023\
图 1 与第 4 节

对照偏好数据直接更新策略与先拟合奖励模型的两条路线。

<a name="r157"></a>

## 157 · 论文 · [DAPO · An Open-Source LLM Reinforcement Learning System at Scale](https://arxiv.org/pdf/2503.14476#page=5)

Yu 等 · 2025\
第 3 节

比较组内得分完全一致和存在差异时，采样能提供的学习信号。

<a name="r158"></a>

## 158 · 论文 · [RoFormer · Enhanced Transformer with Rotary Position Embedding](https://arxiv.org/pdf/2104.09864#page=5)

Su 等 · 2021\
第 3 节与图 1

跟随成对坐标的旋转，区分位置对查询、键和点积的影响。

<a name="r159"></a>

## 159 · 论文 · [Exploration by Random Network Distillation](https://arxiv.org/pdf/1810.12894#page=1)

Burda 等 · ICLR 2019\
图 1 与第 2 节

把游戏截图上的编号与下方的奖励曲线对应起来，区分环境得分与新奇程度。

<a name="r160"></a>

## 160 · 论文 · [Emergence of Locomotion Behaviours in Rich Environments](https://arxiv.org/pdf/1707.02286#page=5)

Heess 等 · 2017\
图 2 与图 3

跟踪本体感觉与地形信息的两条路径，再看动作分布如何产生。

<a name="r161"></a>

## 161 · 论文 · [Trust Region Policy Optimization](https://arxiv.org/pdf/1502.05477#page=6)

Schulman 等 · ICML 2015\
图 1 与图 3

对照连续控制和离散动作的两种输出形式，理解策略如何生成动作。

<a name="r162"></a>

## 162 · 论文 · [Show, Attend and Tell · Neural Image Caption Generation with Visual Attention](https://arxiv.org/pdf/1502.03044#page=2)

Xu 等 · ICML 2015\
图 2、图 3 与图 5

在同一张图像上，观察生成不同词时哪些区域获得较高权重。

<a name="r163"></a>

## 163 · 论文 · [Improved Denoising Diffusion Probabilistic Models](https://arxiv.org/pdf/2102.09672#page=4)

Nichol 与 Dhariwal · ICML 2021\
第 3.2 节与图 3、5

沿两行相同的时间点，比较不同噪声日程保留了多少原图信息。

<a name="r164"></a>

## 164 · 论文 · [RT-1 · Robotics Transformer for Real-World Control at Scale](https://arxiv.org/pdf/2212.06817#page=6)

Brohan 等 · RSS 2023\
第 6 页图 3 与动作的词元化

对照机械臂、底盘和模式三组输出，找出离散编号分别控制什么。

<a name="r165"></a>

## 165 · 论文 · [RT-2 · Vision-Language-Action Models Transfer Web Knowledge to Robotic Control](https://arxiv.org/pdf/2307.15818#page=2)

Brohan 等 · CoRL 2023\
第 2 页图 1 与第 3 节

追踪图中的整数序列如何解码为手腕位移和转角，再与 OpenVLA 的动作表示比较。

<a name="r166"></a>

## 166 · 论文 · [FAST · Efficient Action Tokenization for Vision-Language-Action Models](https://arxiv.org/pdf/2501.09747#page=3)

Pertsch 等 · RSS 2025\
第 3 页图 3 与第 5 页图 4

比较动作逐点离散化和整段压缩的区别，注意图 3 是插值算例。

<a name="r167"></a>

## 167 · 论文 · [PyRUA-REAL: Robot Exploration and Adaptive Learning through RSI in the Real World](https://arxiv.org/pdf/2611.06768#page=4)

Wang 等 · arXiv 预印本 2026\
第 4–5 页图 2 和系统说明，第 21 页附录 A.2 图 17

对照红环照片和识别结果，再沿系统图追踪修正过的程序如何进入下一轮实验。

<a name="r168"></a>

## 168 · 论文 · [HyperAgents](https://arxiv.org/pdf/2603.19461#page=53)

Zhang 等 · arXiv 预印本 2026\
第 4 页图 1，第 53–54 页附录 E.3.1

比较改进任务程序和改进负责修改程序的智能体。附录给出了智能体为自己增加评测分析步骤的例子。
