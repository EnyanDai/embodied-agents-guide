# 智能体

房间里有两张桌子，碗在一张桌上，台灯在另一张桌上。任务是“在灯下查看这只碗”。一个系统找到了碗，也打开了灯，却一直没能完成任务。问题出在哪一步？

<a name="concept-1-1"></a>

**概念 1.1　智能体**　智能体是能感知环境并采取行动的系统。它在每一步接收**观测**，也就是从环境中获得的信息，再依据目标和已有信息选择**行动**。根据历次观测和已经采取的行动来决定下一步的规则，称为**策略**[(Yao et al., 2023)](../references.md#r33)。 行动可能改变环境，新的观测又会影响下一步选择。这种循环把智能体与它所处的环境联系起来。

![AutoGen 中两种智能体分工](../media/papers/autogen-alfworld.webp)

**图 1.1a**　ALFChat 的两种分工。[AutoGen，图 9](https://arxiv.org/pdf/2308.08155#page=24)

**案例　台灯下的碗**　AutoGen 团队在文字模拟环境 ALFWorld 中比较了两套协作方案。左图中，助手选择动作，执行器把动作交给环境，再将观测传回助手。右图增加了一个角色，在任务开始时和助手反复做出同一动作时提供常识提示。两套系统面对同一道题，差异出现在取碗这一步[(Wu et al., 2023)](../references.md#r86)。

![灯与碗的两种对话执行记录](../media/papers/autogen-bowl.webp)

**图 1.1b**　同一任务中，红色记录标出失败，绿色记录标出修正。[AutoGen，图 10](https://arxiv.org/pdf/2308.08155#page=25)

左栏的助手找到了碗，却空手走到灯下，反复开灯。**看到碗和拿着碗是两种不同的状态**。右栏收到先取碗的提示，助手折返拿起碗，才在灯下完成任务。论文表 3 报告的 ALFWorld 平均成功率由双角色的 **54%** 提升到三角色的 **69%**[(Wu et al., 2023)](../references.md#r86)。

<a name="lecture-1-1"></a>

<a name="lecture-1-1-focus"></a>

<!-- study 1.1 -->
***讲义***　[《Hello-Agents》 第 1 章 §1.1　什么是智能体？](https://datawhalechina.github.io/hello-agents/#/chapter1/%E7%AC%AC%E4%B8%80%E7%AB%A0%20%E5%88%9D%E8%AF%86%E6%99%BA%E8%83%BD%E4%BD%93?id=_11-%e4%bb%80%e4%b9%88%e6%98%af%e6%99%ba%e8%83%bd%e4%bd%93%ef%bc%9f)　看图 1.1，找出观测从哪里来、行动又改变了什么。接着读恒温器的例子。

***课件***　[斯坦福 CS329Z 第 1 讲 · 智能体系统导论（全 71 页）](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf)　[从感知和行动到强化学习、大模型智能体 · 第 18–28 页](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=18)　[定位第 22 页](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=22)　顺着动作和反馈两条箭头，再比较下一页的大模型怎样参与决策。

***视频***　[斯坦福 CS329Z 第 1 讲 · 智能体的发展与交互方式 · 07:40 起](https://www.youtube.com/watch?v=DGI4vucR71w&t=460s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-2"></a>

**概念 1.2　大模型智能体**　大模型智能体以语言模型为决策核心。模型根据任务目标和当前**上下文**判断下一步，既可以直接回答，也可以选择工具、请求新的观测或把子任务交给其他智能体。**运行框架**负责组织模型输入、执行获准的操作并收集结果[(斯坦福 CS329Z，第 5 讲)](../references.md#r93)。 跨越多轮交互时，系统可以从**记忆**中取回相关经验[(Park et al., 2023)](../references.md#r135)。 模型再依据这些信息调整计划，运行框架检查任务是否达到结束条件[(AMAP CV Lab, 2026)](../references.md#r134)。

在[强化学习智能体](../rl/return.md#concept-2-1)中，策略通过与环境交互，依据累积奖励来改进。大模型智能体则强调用语言模型组织决策。两者可以出现在同一台机器人上。例如，语言模型决定先找苹果还是先抓取，强化学习训练出的价值函数可以帮助它判断哪个动作更有把握成功。

![ABot-AgentOS 的模型、技能、运行框架与记忆系统](../media/papers/abot-system.webp)

**图 1.2**　ABot-AgentOS 的系统架构。[AMAP CV Lab，图 1](https://arxiv.org/pdf/2607.10350v3#page=6)

**案例　端侧与云端怎样分工**　沿着 ABot-AgentOS 的架构图从左向右看。语音、应用指令和相机画面进入系统，机器人本地的小模型处理每一轮交互。遇到复杂推理或长程规划时，它可以请求云端大模型协助。上方的[技能库](./tools.md#concept-1-13)提供导航、操作和视觉能力，下方的[记忆系统](./context.md#concept-1-8)保存可复用的信息。中间的[运行框架](./tools.md#concept-1-17)负责在执行中核验进度，并把未完成的部分交回模型处理[(AMAP CV Lab, 2026)](../references.md#r134)。

<a name="lecture-1-2"></a>

<a name="lecture-1-2-focus"></a>

<!-- study 1.2 -->
***讲义***　[《Hello-Agents》 第 1 章 §1.1.2　大语言模型驱动的新范式](https://datawhalechina.github.io/hello-agents/#/chapter1/%E7%AC%AC%E4%B8%80%E7%AB%A0%20%E5%88%9D%E8%AF%86%E6%99%BA%E8%83%BD%E4%BD%93?id=_112-%e5%a4%a7%e8%af%ad%e8%a8%80%e6%a8%a1%e5%9e%8b%e9%a9%b1%e5%8a%a8%e7%9a%84%e6%96%b0%e8%8c%83%e5%bc%8f)　对照表 1.1，跟着旅行助手看天气预报怎样改变原先的计划。

***课件***　[斯坦福 CS329Z 第 1 讲 · 智能体系统导论（全 71 页）](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf)　[大模型智能体的组成 · 第 29–32 页](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=29)　[定位第 30 页](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=30)　沿系统图辨认推理、记忆、工具和环境。第 53 页把它们放进一次完整交互。

***视频***　[斯坦福 CS329Z 第 1 讲 · 大模型智能体的组成 · 22:05 起](https://www.youtube.com/watch?v=DGI4vucR71w&t=1325s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-3"></a>

**概念 1.3　具身智能体**　具身智能体通过实体或仿真的身体，在环境中感知、决策和行动。传感器的位置与视野决定它能观察到什么，身体结构和运动能力限制它能执行哪些动作。它还可以主动移动，改变自己的观察条件，获取下一步决策所需的信息。因此，身体的形态与环境的布局会共同影响解决任务的策略。

![从室外到室内的四个检查点](../media/papers/abot-world.webp)

**图 1.3a**　跨场景任务与机器人的观察位置。[EmbodiedWorldBench，图 5](https://arxiv.org/pdf/2607.10350v3#page=15)

**案例　一次跨场景巡查**　在 EmbodiedWorldBench 的这项仿真任务中，智能体先去街上找 Tom。若没有找到，就去检查 Lily 家的泳池和客厅里的电视，最后回到车库门口汇报。站在街上时，它看不到客厅里的电视。走进房间既改变了所在位置，也让它获得了判断电视状态的新证据。回到车库门口时，先前看见的场景早已离开视野，智能体还得记住每一处的检查结果[(AMAP CV Lab, 2026)](../references.md#r134)。

![语言相关性和当前场景下的技能可行性共同决定下一步](../media/papers/saycan.webp)

**图 1.3b**　SayCan 如何选择下一项技能。[Ahn 等，图 3](https://arxiv.org/pdf/2204.01691#page=5)

**案例　先找到苹果，还是直接拿起它？**　SayCan 接到“把苹果放到桌上”的指令。图左的语言模型判断每项技能与任务是否相关。图右的价值函数通过[强化学习](../rl/return.md#concept-2-1)训练，估计在当前场景中执行技能的成功概率。看图中间两行，“找苹果”的估计值为 **0.6**，“拿起苹果”只有 **0.2**。两步都有用，但还没找到苹果就伸手，抓空的可能性更大。机器人先去找，看到苹果后再重新选择[(Ahn et al., 2022)](../references.md#r36)。

把同样的判断用在[课题组的抓瓶录像](../appendix/media.md#video-01-openarmx)上。手指合拢只说明动作已经执行，看到水瓶随手一起抬离桌面，才有证据判断抓取成功。

<!-- study 1.3 -->
***论文***　[SayCan · Ahn et al., 2022　图 2、图 3 与算法 1](https://arxiv.org/pdf/2204.01691#page=4)　读第 4–5 页。先看语言模型和价值函数如何给候选技能打分，再看执行一步后怎样重新选择。

***教程***　[Google Research · 机器人如何按指令完成多步任务](https://research.google/blog/towards-helpful-robots-grounding-language-in-robotic-affordances/)　从厨房任务的演示开始，读到 Training Policies and Value Functions，弄清机器人如何学会判断技能的成功概率。
<!-- /study -->

<!-- /concept -->

<a name="slides"></a>

<!-- slides -->
[按概念查看课件](../appendix/slides.md)
