# 任务规划、多智能体协作与自我改进

机器人要把可乐放进最上面的抽屉。先拿起可乐还是先拉开抽屉？中途受到干扰，哪些步骤需要重做？如果每次都在同一步出错，智能体能否自己找出原因，让下次执行更可靠？

<a name="concept-1-18"></a>

**概念 1.18　任务规划**　任务规划从当前状态和目标出发，选择可用的动作，确定它们的先后关系[(斯坦福 CS329Z，第 6 讲)](../references.md#r104)。 每个动作都有前提条件，执行后又会改变某些条件。制定计划时，可以从目标倒推，找出还缺哪些条件、哪些动作能满足它们，再从当前状态顺推，检查前一步会不会破坏后一步仍然需要的条件。

![抽屉关闭、抽屉打开，两次操作失败时的不同状态（1）](../media/papers/inner-15.jpg) ![抽屉关闭、抽屉打开，两次操作失败时的不同状态（2）](../media/papers/inner-36.jpg)

**图 1.18**　打开抽屉失败与放入可乐失败。[Inner Monologue，实机录像 00:15 与 00:36](../media/05-inner-monologue.mp4)

**案例　为什么先开抽屉**　Inner Monologue 论文表 6 列出了一项厨房任务，要求机器人把可乐放进最上层抽屉[(Huang et al., 2022)](../references.md#r37)。 从放入动作往前推，抽屉得先打开，机器人还得拿起罐子。画面中只有一只夹爪，拿着罐子就腾不出手去拉把手。这解释了机器人为何先开抽屉，再取罐放入。

在同一段实机演示中，研究者两次干扰机器人的动作。对照第 15 秒和第 36 秒，右侧都出现了失败提示。为什么机器人两次重试的动作不同？

<a name="video-05-inner-monologue"></a>

<!-- video 05-inner-monologue -->
[▶ Inner Monologue 开抽屉与取罐 · 00:54](../media/05-inner-monologue.mp4)　[按时间点观察](https://enyandai.github.io/embodied-agents-guide/agents/coordination/#video-05-inner-monologue)

第一次，抽屉仍然关着，机器人再次拉开抽屉。第二次，可乐回到了台面上，抽屉却还开着。此时可以直接重试“把可乐放进抽屉”。判断从哪一步恢复，要看已经满足的条件中哪些仍然成立。

<a name="lecture-1-18"></a>

<a name="lecture-1-18-focus"></a>

<!-- study 1.18 -->
***讲义***　[《Hello-Agents》 第 14 章 §14.2.1–14.2.2　什么是 TODO 驱动的研究](https://datawhalechina.github.io/hello-agents/#/chapter14/%E7%AC%AC%E5%8D%81%E5%9B%9B%E7%AB%A0%20%E8%87%AA%E5%8A%A8%E5%8C%96%E6%B7%B1%E5%BA%A6%E7%A0%94%E7%A9%B6%E6%99%BA%E8%83%BD%E4%BD%93?id=_1421-%e4%bb%80%e4%b9%88%e6%98%af-todo-%e9%a9%b1%e5%8a%a8%e7%9a%84%e7%a0%94%e7%a9%b6)　看研究助手怎样把一个宽泛问题拆成可以分别查证的待办项。

***课件***　[斯坦福 CS329Z 第 6 讲 · 智能体设计模式（全 86 页）](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf)　[工作流、任务分解与并行调度 · 第 8–30 页](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf#page=8)　[定位第 19 页](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf#page=19)　看调度者怎样把大任务分派给多个执行者，再同预先写好的工作流比较。

***视频***　[斯坦福 CS329Z 第 6 讲 · 如何分解任务、安排先后与并行步骤 · 06:57 起](https://www.youtube.com/watch?v=JC_pLC5EX_w&t=417s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-19"></a>

**概念 1.19　规划与执行**　规划器决定要做哪些操作，以及每项操作需要哪些结果。执行器负责调用工具或操纵设备，返回实际结果。调度器跟踪各项操作的**依赖关系**[(S. Kim et al., 2024)](../references.md#r127)。 只要输入齐备、资源允许，彼此独立的操作就能同时开始。执行结果可以作为下一步的输入，也可能表明原先的前提已不成立，需要重新规划。

![并行取得两个输入，等待依赖满足再求比值](../media/papers/llmcompiler.webp)

**图 1.19**　LLMCompiler 的任务依赖和调度。[Kim 等，图 2](https://arxiv.org/pdf/2312.04511#page=4)

**案例　两次查询何时可以并行**　LLMCompiler 论文图 2 用有向无环图表示任务依赖[(S. Kim et al., 2024)](../references.md#r127)。 查询微软和苹果市值的两个节点之间没有连线，两次查询可以同时发出。两条边汇入计算比值的节点。即使微软的市值先返回，调度器也得等苹果的结果到齐，才能把两个数填入算式，交给执行器计算。

<a name="lecture-1-19"></a>

<a name="lecture-1-19-focus"></a>

<!-- study 1.19 -->
***讲义***　[《Hello-Agents》 第 4 章 §4.3.1–4.3.4　Plan-and-Solve 的工作原理](https://datawhalechina.github.io/hello-agents/#/chapter4/%E7%AC%AC%E5%9B%9B%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E7%BB%8F%E5%85%B8%E8%8C%83%E5%BC%8F%E6%9E%84%E5%BB%BA?id=_431-plan-and-solve-%e7%9a%84%e5%b7%a5%e4%bd%9c%e5%8e%9f%e7%90%86)　对照图 4.2 和运行实例，找出规划器交给执行器的信息。

***课件***　[斯坦福 CS329Z 第 6 讲 · 智能体设计模式（全 86 页）](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf)　[先规划后执行与任务依赖 · 第 47–54 页](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf#page=47)　[定位第 50 页](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf#page=50)　先读图中规划器给出的任务依赖，再与第 48 页的 ReWOO 比较，找出哪些检索可以同时做。

***视频***　[斯坦福 CS329Z 第 6 讲 · LLMCompiler 怎样并行查询微软与苹果的市值 · 52:14 起](https://www.youtube.com/watch?v=JC_pLC5EX_w&t=3134s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-20"></a>

**概念 1.20　多智能体协作**　多个智能体围绕共同目标分工，各自根据接收到的信息选择行动，再把结果传给其他成员，就形成了多智能体协作[(Wu et al., 2023)](../references.md#r86)。 设计协作方式时，要明确每个角色能观察什么、能调用哪些工具、应把什么结果交给谁。遇到停滞时，还要判断究竟是缺少关键信息，还是需要调整分工或计划。

![调度器维护任务账本与进度账本](../media/papers/magentic-ledger.webp)

**图 1.20**　Magentic-One 的调度器与四个执行角色。[Fourney 等，图 2](https://arxiv.org/pdf/2411.04468#page=5)

**案例　任务停滞时如何重新分工**　[第一节的 AutoGen 实验](./intro.md)用新增角色为 ALFWorld 任务补充常识[(Wu et al., 2023)](../references.md#r86)。 Magentic-One 论文图 2 展示了调度器的双循环[(Fourney et al., 2024)](../references.md#r136)。 外循环（实线）用任务账本区分事实与猜测、记录计划。内循环（虚线）用进度账本判断有无进展、接下来由谁做什么。停滞计数超过 2 时，返回外循环修订计划。

<a name="lecture-1-20"></a>

<a name="lecture-1-20-focus"></a>

<!-- study 1.20 -->
***讲义***　[《Hello-Agents》 第 6 章 §6.2.1–6.2.4　AutoGen 的核心机制](https://datawhalechina.github.io/hello-agents/#/chapter6/%E7%AC%AC%E5%85%AD%E7%AB%A0%20%E6%A1%86%E6%9E%B6%E5%BC%80%E5%8F%91%E5%AE%9E%E8%B7%B5?id=_621-autogen-%e7%9a%84%e6%a0%b8%e5%bf%83%e6%9c%ba%e5%88%b6)　先读 AutoGen 的角色和消息机制，再看软件开发团队怎样分工、交接和结束对话。

***课件***　[斯坦福 CS329Z 第 8 讲 · 多智能体系统（全 92 页）](https://web.stanford.edu/class/cs329z/slides/lecture08.pdf)　[单智能体与多智能体的适用条件 · 第 7–15 页](https://web.stanford.edu/class/cs329z/slides/lecture08.pdf#page=7)　[定位第 10 页](https://web.stanford.edu/class/cs329z/slides/lecture08.pdf#page=10)　先看多个角色怎样构成一个系统，再到第 16 页比较不同的调度方式。

***视频***　[斯坦福 CS329Z 第 8 讲 · 多智能体的角色分工与调度方式 · 16:54 起](https://www.youtube.com/watch?v=TlX_ft_PQIM&t=1014s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-21"></a>

**概念 1.21　结果验证与反馈**　结果验证依据预先规定的成功条件，检查行动是否达到了目标。反馈把检查结果送回决策过程，影响下一次尝试。只知道成败，可以决定是否重试。要判断从哪里改起，还得把动作和执行后的观测逐步对照，找出预期与现实最早出现分歧的地方。修改方案后，仍须按原来的条件复验。

![评价器、反思模块和行动者之间的信息流](../media/papers/reflexion.webp)

**图 1.21**　Reflexion 如何将本轮经验带入下一轮。[Shinn 等，图 2a](https://arxiv.org/pdf/2303.11366#page=4)

**案例　怎样记住上次的失败**　Reflexion 论文图 2 中，短期记忆保存本轮动作和观测，评价器给出评分，反思模块依据轨迹和评分提炼经验，写入长期记忆[(Shinn et al., 2023)](../references.md#r126)。 在 ALFWorld 实验中，智能体有时会误以为自己已经拿到了物品[(Shinn et al., 2023)](../references.md#r126)。 下次尝试时，行动者可以借助这条经验，先查环境是否确认取物成功，再决定下一步。

<a name="lecture-1-21"></a>

<a name="lecture-1-21-focus"></a>

<!-- study 1.21 -->
***讲义***　[《Hello-Agents》 第 4 章 §4.4.1–4.4.2　Reflection 机制的核心思想](https://datawhalechina.github.io/hello-agents/#/chapter4/%E7%AC%AC%E5%9B%9B%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E7%BB%8F%E5%85%B8%E8%8C%83%E5%BC%8F%E6%9E%84%E5%BB%BA?id=_441-reflection-%e6%9c%ba%e5%88%b6%e7%9a%84%e6%a0%b8%e5%bf%83%e6%80%9d%e6%83%b3)　从图 4.3 找出评价结果怎样进入下一次尝试。再比较自我反思与外部测试。

***课件***　[斯坦福 CS329Z 第 13 讲 · 评测与基准设计（全 71 页）](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf)　[智能体任务、环境与验证方法 · 第 29–51 页](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=29)　[定位第 36 页](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf#page=36)　将验证条件与前两页的任务和环境对照，判断哪些证据足以证明任务成功。

***视频***　[斯坦福 CS329Z 第 13 讲 · 任务结果怎样验证 · 39:33 起](https://www.youtube.com/watch?v=_iVIugwpiUI&t=2373s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-22"></a>

**概念 1.22　递归自我改进（RSI）**　递归自我改进指智能体根据执行和评测结果修改自身，再由更新后的系统提出并检验下一轮改动。前面的 Reflexion 会记住一次失败的教训。再往前一步，智能体可以改写自己调用的程序，甚至改变自己寻找错误、设计实验的方法[(Zhang et al., 2026)](../references.md#r168)。

**案例　桌上有五个红环，机器人为什么只数到四个？**　机器人摆好井字棋的棋子后，PyRUA-REAL 报告红环偏离目标 80.6 毫米，超过了 25 毫米的容许误差[(Wang et al., 2026)](../references.md#r167)。下一步该让机械臂重摆，还是先检查这个距离是怎么算出来的？

![原始照片中两个红环相接。程序修正前检出四个红环，修正后在同一张照片上检出五个。](../media/papers/pyrua-rings.webp)

**图 1.22a**　同一张照片在修改识别程序前后的检测结果。[PyRUA-REAL，图 17](https://arxiv.org/pdf/2611.06768#page=21)

看白箭头指向的两个红环。它们紧挨着，识别程序只找到了一个外轮廓。图下方的绿色代码把相连的红环分开。智能体用新程序重读**同一张照片**，检出五个红环，最近的一个离目标只有 5.7 毫米。两次读数之间，机械臂没有动。两次读数的差距不能用来衡量抓取精度的提升。为检验新程序，智能体又检查了 178 帧新拍的静态画面，随后重新运行实机任务。

![右侧执行程序产生反馈，中间的研究员和工程师据此设计实验并修改程序，左侧保存的经验供后续实验调用。](../media/papers/pyrua-architecture.webp)

**图 1.22b**　PyRUA-REAL 如何将一次实验的结果用到下一轮改进中。[PyRUA-REAL，图 2](https://arxiv.org/pdf/2611.06768#page=4)

**一次修复怎样影响下一轮？**　单看这次纠错，还看不到“递归”。从图右侧沿蓝色箭头读到反馈（Feedback）。“工程师”智能体查看照片和日志，修改并测试代码。“研究员”智能体把验证过的程序和经验存入左侧的经验库。设计下一轮实验时，它会从库里选取相关记录，决定测什么、怎样测。整个过程保持基础模型的参数不变[(Wang et al., 2026)](../references.md#r167)。

**如果连查错的方法也能改呢？**　在 HyperAgents 的实验里，负责改代码的智能体给自己增加了一个分析步骤。此后，它可以先统计以往测试的成败、整理错误信息，再决定改哪里。跟红环案例相比，这次被改写的是智能体用来提出下一轮修改的程序[(Zhang et al., 2026)](../references.md#r168)。

<!-- study 1.22 -->
***论文***　[PyRUA-REAL · Wang et al., 2026](https://arxiv.org/pdf/2611.06768#page=21)　先看第 21 页图 17。哪条证据让智能体决定先改视觉程序？再读第 4–5 页，找出谁决定下一轮实验要检验什么。

***选读***　[HyperAgents · Zhang et al., 2026](https://arxiv.org/pdf/2603.19461#page=53)　读附录 E.3.1（第 53–54 页）。加入评测分析步骤后，智能体多了哪些依据来决定改哪段代码？
<!-- /study -->

<!-- /concept -->

<a name="slides"></a>

<!-- slides -->
[按概念查看课件](../appendix/slides.md)
