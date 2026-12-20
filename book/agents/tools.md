# 工具、技能与执行循环

模型可以建议重新定位水瓶，也可以建议再跑一次测试。谁来执行这些操作，又怎样把结果交还模型？

<a name="concept-1-12"></a>

**概念 1.12　工具调用**　工具是智能体可以通过约定接口使用的外部程序。一次工具调用从模型选择工具开始。模型根据任务和工具说明，写出要调用的工具名和参数。运行框架接收这份请求，执行相应操作，再把结果或错误信息返回给模型。模型读到返回值后，才能据此判断下一步该做什么。

![模型在文本中向不同工具发起请求并利用结果](../media/papers/toolformer.webp)

**图 1.12**　Toolformer 的四种工具调用。[Schick 等，图 1](https://arxiv.org/pdf/2302.04761#page=1)

**案例　计算器如何参与生成**　Toolformer 论文把模型写出的请求和工具返回值一起标在文本里[(Schick et al., 2023)](../references.md#r34)。 看蓝色的计算器示例，1400 名参加者里有 400 人通过测试。留意蓝色括号里的箭头。左边是模型写出的计算器请求 `Calculator(400 / 1400)`，右边是计算器返回的近似值 `0.29`。括号外的 `29%` 是模型根据返回值续写的通过率。计算器负责求值，用哪个数作分母，仍要由模型根据题意决定。

**教学模拟**　先用 `locate("水瓶")` 定位，再挪动水瓶，让夹爪按原来的记录执行 `move(2)`。回执说“夹爪已到第 2 格”，能据此断定水瓶也在第 2 格吗？

<a name="tools"></a>

<!-- lab tools -->
[互动算例 · 瓶子移动后，下一步选什么？](https://enyandai.github.io/embodied-agents-guide/agents/tools/#tools)

<a name="lecture-1-12"></a>

<a name="lecture-1-12-focus"></a>

<!-- study 1.12 -->
***讲义***　[《Hello-Agents》 第 4 章 §4.2.2　工具的定义与实现](https://datawhalechina.github.io/hello-agents/#/chapter4/%E7%AC%AC%E5%9B%9B%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E7%BB%8F%E5%85%B8%E8%8C%83%E5%BC%8F%E6%9E%84%E5%BB%BA?id=_422-%e5%b7%a5%e5%85%b7%e7%9a%84%e5%ae%9a%e4%b9%89%e4%b8%8e%e5%ae%9e%e7%8e%b0)　看搜索工具的名称、用途和实现，找出模型与外部程序各做了哪一步。

***课件***　[斯坦福 CS329Z 第 4 讲 · 工具与函数调用（全 68 页）](https://web.stanford.edu/class/cs329z/slides/lecture04.pdf)　[工具接口与 Toolformer 的调用筛选 · 第 14–31 页](https://web.stanford.edu/class/cs329z/slides/lecture04.pdf#page=14)　[定位第 18 页](https://web.stanford.edu/class/cs329z/slides/lecture04.pdf#page=18)　先区分模型生成的请求与工具执行的操作，再看 Toolformer 怎样筛选调用记录。

***视频***　[斯坦福 CS329Z 第 4 讲 · 工具的定义与调用方式 · 20:54 起](https://www.youtube.com/watch?v=s0S38lz6O7M&t=1254s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-13"></a>

**概念 1.13　智能体技能**　智能体技能把完成一类任务所需的步骤与判断条件组织成可复用的单元。工具提供一次操作的接口，技能则说明何时采用哪些操作、怎样组合，以及如何检查结果。按 Agent Skills 规范[(Agent Skills 规范)](../references.md#r101)，一项技能以 `SKILL.md` 为入口，写明名称、适用场景和操作说明，还可附带脚本与参考资料。

![技能的登记与检索](../media/papers/voyager-library.webp)

**图 1.13**　Voyager 如何写入和检索技能。[Wang 等，图 4](https://arxiv.org/pdf/2305.16291#page=4)

**案例　把成功的程序留给下次任务**　Voyager 用另一种方式保存技能。看论文图 4[(Wang et al., 2023)](../references.md#r105) 上半部，系统把验证过的程序存入技能库，用描述这段程序的向量作检索键。下半部的任务是制作铁镐。系统根据制作建议和环境反馈，找出冶炼铁锭、制作木棍等相关程序，供模型组合使用。

<a name="lecture-1-13"></a>

<a name="lecture-1-13-focus"></a>

<!-- study 1.13 -->
***课件***　[斯坦福 CS329Z 第 7 讲 · 智能体的记忆架构（全 103 页）](https://web.stanford.edu/class/cs329z/slides/lecture07.pdf)　[Voyager 技能库与程序记忆 · 第 30–41 页](https://web.stanford.edu/class/cs329z/slides/lecture07.pdf#page=30)　[定位第 33 页](https://web.stanford.edu/class/cs329z/slides/lecture07.pdf#page=33)　沿着 Voyager 技能库的写入和检索路径，追踪验证过的程序怎样被再次调用。

***视频***　[斯坦福 CS329Z 第 7 讲 · Voyager 怎样存储技能并检索制作铁镐的程序 · 33:33 起](https://www.youtube.com/watch?v=qh5tP6PBZ6U&t=2013s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-14"></a>

**概念 1.14　执行循环**　执行循环是智能体反复依据反馈作出决策的过程。每一轮，模型结合目标和已有记录选择行动，程序执行后将新观测加入上下文[(OpenAI，Codex 执行循环)](../references.md#r125)。 下一轮可以沿用原计划，也可以根据错误或环境变化改换做法。一次操作执行成功，只能说明这一步完成了。是否结束整个循环，还要检查任务目标是否达成。

![课程、执行循环和技能库](../media/papers/voyager-loop.webp)

**图 1.14**　Voyager 的任务生成、执行和验证。[Wang 等，图 2](https://arxiv.org/pdf/2305.16291#page=2)

**案例　一次探索怎样进入下一轮**　沿着 Voyager 图 2[(Wang et al., 2023)](../references.md#r105) 中间的箭头看，模型生成的程序交给游戏环境执行。物品栏的变化和代码报错都能成为下一轮修改程序的依据。右下角的自我验证模块还要判断任务是否完成。验证通过后，系统才把程序加入技能库，并更新探索进度。

<a name="lecture-1-14"></a>

<a name="lecture-1-14-focus"></a>

<!-- study 1.14 -->
***讲义***　[《Hello-Agents》 第 1 章 §1.3.3–1.3.4　执行行动循环](https://datawhalechina.github.io/hello-agents/#/chapter1/%E7%AC%AC%E4%B8%80%E7%AB%A0%20%E5%88%9D%E8%AF%86%E6%99%BA%E8%83%BD%E4%BD%93?id=_133-%e6%89%a7%e8%a1%8c%e8%a1%8c%e5%8a%a8%e5%be%aa%e7%8e%af)　把代码和运行记录逐轮对照，找到观测写回历史和退出循环的位置。

***课件***　[斯坦福 CS329Z 第 6 讲 · 智能体设计模式（全 86 页）](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf)　[Pi 的执行循环与上下文管理 · 第 76–86 页](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf#page=76)　[定位第 80 页](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf#page=80)　顺着 Pi 的循环看工具结果何时写回上下文，以及什么条件会触发下一次调用。

***视频***　[斯坦福 CS329Z 第 6 讲 · Pi 如何在执行循环中推理并调用工具 · 1:13:11 起](https://www.youtube.com/watch?v=JC_pLC5EX_w&t=4391s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-15"></a>

**概念 1.15　ReAct**　ReAct 将推理与行动交替组织起来[(Yao et al., 2023)](../references.md#r33)。 模型先在推理步骤中梳理已有证据，区分确定的信息与暂时的猜测，提出下一步要检验的判断。行动则让智能体查询信息或改变环境，带回新的观测。把观测与先前的判断对照，智能体就能发现哪些假设落空了，或确认可以转入下一个子任务。

![同一 ALFWorld 任务中两条不同的执行轨迹](../media/papers/react-alfworld.webp)

**图 1.15**　在虚拟厨房里找胡椒瓶。[ReAct，图 1 下半部](https://arxiv.org/pdf/2210.03629#page=2)

**案例　同一个抽屉，两条执行轨迹**　看论文图 1 下半部的 ALFWorld 任务[(Yao et al., 2023)](../references.md#r33)。左侧的智能体没在水槽里看到胡椒瓶，却反复尝试从那里拿取。右侧的智能体先搜索橱柜和台面，在 3 号台面发现胡椒瓶。直到收到已拿起的反馈，它才转向 1 号抽屉，打开抽屉并放入瓶子。

<a name="lecture-1-15"></a>

<a name="lecture-1-15-focus"></a>

<!-- study 1.15 -->
***讲义***　[《Hello-Agents》 第 4 章 §4.2.1–4.2.4　ReAct 的工作流程](https://datawhalechina.github.io/hello-agents/#/chapter4/%E7%AC%AC%E5%9B%9B%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E7%BB%8F%E5%85%B8%E8%8C%83%E5%BC%8F%E6%9E%84%E5%BB%BA?id=_421-react-%e7%9a%84%e5%b7%a5%e4%bd%9c%e6%b5%81%e7%a8%8b)　从图 4.1 看到调试一节，留意上一次观察如何改变下一次行动。

***课件***　[斯坦福 CS329Z 第 6 讲 · 智能体设计模式（全 86 页）](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf)　[ReAct、反思与代码动作 · 第 31–46 页](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf#page=31)　[定位第 33 页](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf#page=33)　看推理和行动怎样交替，对照第 34 页找出下一次决策所依据的观测。

***视频***　[斯坦福 CS329Z 第 6 讲 · 推理与行动交替进行 · 33:40 起](https://www.youtube.com/watch?v=JC_pLC5EX_w&t=2020s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-16"></a>

**概念 1.16　编程智能体**　编程智能体是以软件工程任务为目标、能在项目环境中持续作出决策并执行操作的系统。连接模型和项目环境的**智能体操作接口**决定它能看到哪些源码、能以什么粒度编辑文件[(Yang et al., 2024)](../references.md#r90)。 智能体还要依据代码库的实际状态判断问题出在哪里，选择改动范围，并用执行结果检验自己的判断。若测试暴露了新的问题，它可以追查原因、修订方案，再次验证。

![有行号的文件观察与指定范围的编辑指令](../media/papers/swe-editor.webp)

**图 1.16**　SWE-agent 的文件查看与编辑接口。[Yang 等，图 3](https://arxiv.org/pdf/2405.15793#page=4)

**案例　一次有依据的代码修改**　SWE-agent 论文图 3[(Yang et al., 2024)](../references.md#r90) 左侧的文件查看器显示带行号的源码。智能体据此判断还要检查各项的幂次是否相同，便在右侧用 `edit 404:407` 指定替换范围。编辑后，查看器会返回更新后的内容。此时只能确认代码已写入。要判断问题是否解决，还得重新运行原先失败的测试。可以对照 [Codex Cloud](https://developers.openai.com/codex/cloud/) 的云端工作区和 [Claude Code](https://code.claude.com/docs/en/how-claude-code-works) 的本地工具，找出两者在哪里运行测试。

<a name="lecture-1-16"></a>

<a name="lecture-1-16-focus"></a>

<!-- study 1.16 -->
***讲义***　[《Hello-Agents》 第 9 章 §9.6.1–9.6.2　场景设定与需求分析](https://datawhalechina.github.io/hello-agents/#/chapter9/%E7%AC%AC%E4%B9%9D%E7%AB%A0%20%E4%B8%8A%E4%B8%8B%E6%96%87%E5%B7%A5%E7%A8%8B?id=_961-%e5%9c%ba%e6%99%af%e8%ae%be%e5%ae%9a%e4%b8%8e%e9%9c%80%e6%b1%82%e5%88%86%e6%9e%90)　看代码库维护助手怎样查文件、记笔记和恢复进度。想动手时再读 9.6.3。

***课件***　[斯坦福 CS329Z 第 18 讲 · 编程智能体（全 84 页）](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf)　[SWE-agent 与代码库操作界面 · 第 52–73 页](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=52)　[定位第 56 页](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=56)　看 SWE-agent 如何把编辑、运行和查看结果组织成反复执行的过程。

***视频***　[斯坦福 CS329Z 第 18 讲 · SWE-agent 如何让模型在终端中编辑文件 · 49:27 起](https://www.youtube.com/watch?v=kx6314HoVPI&t=2967s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-17"></a>

**概念 1.17　运行框架**　运行框架（Agent Harness）是组织模型与外部环境持续交互的软件层[(OpenAI，Codex 执行循环)](../references.md#r125)。 它维护任务状态，决定每轮向模型提供哪些信息，检查请求是否在允许的范围内，调度工具、接收结果并保存调用记录。出现错误时，框架还要决定怎样把错误交还模型，以及何时重试、请求协助或结束任务。

![主模型、技能执行器与验证器的反馈关系](../media/papers/abot-harness.webp)

**图 1.17**　运行中的验证与结束前的验证。[ABot-AgentOS，图 2](https://arxiv.org/pdf/2607.10350v3#page=7)

**案例　谁来判断任务是否完成**　在 ABot-AgentOS 图 2[(AMAP CV Lab, 2026)](../references.md#r134) 中，主模型结合场景和记忆制订计划，把多步操作交给技能执行器（Skill Runner）。验证器（Verifier）在执行中检查是否仍有进展，在结束前检查目标是否达成。沿着图下方的虚线回看，验证意见会返回主模型，供它修订计划。

<a name="lecture-1-17"></a>

<a name="lecture-1-17-focus"></a>

<!-- study 1.17 -->
***讲义***　[《Hello-Agents》 第 9 章 §9.5.1–9.5.4　设计理念与安全机制](https://datawhalechina.github.io/hello-agents/#/chapter9/%E7%AC%AC%E4%B9%9D%E7%AB%A0%20%E4%B8%8A%E4%B8%8B%E6%96%87%E5%B7%A5%E7%A8%8B?id=_951-%e8%ae%be%e8%ae%a1%e7%90%86%e5%bf%b5%e4%b8%8e%e5%ae%89%e5%85%a8%e6%9c%ba%e5%88%b6)　以终端工具为例，找出运行框架如何限制操作范围。这里只涉及工具执行这一环。

***课件***　[斯坦福 CS329Z 第 5 讲 · 智能体框架与编排（全 132 页）](https://web.stanford.edu/class/cs329z/slides/lecture05.pdf)　[运行框架与工具、状态管理 · 第 77–89 页](https://web.stanford.edu/class/cs329z/slides/lecture05.pdf#page=77)　[定位第 80 页](https://web.stanford.edu/class/cs329z/slides/lecture05.pdf#page=80)　从框架图出发，比较第 82–85 页的系统各自提供哪些工具、保存哪些记录。

***视频***　[斯坦福 CS329Z 第 5 讲 · 运行框架的组成与职责 · 55:36 起](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3336s)
<!-- /study -->

<!-- /concept -->

<a name="slides"></a>

<!-- slides -->
[按概念查看课件](../appendix/slides.md)
