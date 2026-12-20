# 提示、检索、记忆与推理

同一个模型，为什么有时换一条指令就能完成任务，有时还得补充示例、查阅记录，甚至重新做一次实验？

<a name="concept-1-4"></a>

**概念 1.4　提示**　提示是为了让模型完成某项任务而提供的输入。指令说明要做什么，输入材料给出处理对象，示例和格式要求可以进一步限定怎样作答。同一类任务往往只有部分内容会变化。把固定的要求保留下来，为变化的内容留出位置，就得到**提示模板**[(Schulhoff et al., 2024)](../references.md#r31)。

![填入主题前后的提示模板](../media/papers/prompt-template.webp)

**图 1.4**　一条提示和它的模板。[The Prompt Report，图 1.2](https://arxiv.org/pdf/2406.06608#page=5)

**案例　一个主题，两种写法**　《The Prompt Report》图 1.2 把写诗的要求和诗的主题分开[(Schulhoff et al., 2024)](../references.md#r31)。 模板中留有一个待填的主题，填入 `trees` 后，模型收到的具体任务就是写一首关于树的诗。换掉主题，写诗的要求仍然有效。在智能体系统中，还有哪些信息会随这次请求一同送给模型？

<a name="lecture-1-4"></a>

<a name="lecture-1-4-focus"></a>

<!-- study 1.4 -->
***讲义***　[《Hello-Agents》 第 3 章 §3.2.1　提示工程](https://datawhalechina.github.io/hello-agents/#/chapter3/%E7%AC%AC%E4%B8%89%E7%AB%A0%20%E5%A4%A7%E8%AF%AD%E8%A8%80%E6%A8%A1%E5%9E%8B%E5%9F%BA%E7%A1%80?id=_321-%e6%8f%90%e7%a4%ba%e5%b7%a5%e7%a8%8b)　读第（4）项，看看角色、示例和输出格式怎样影响回答。

***课件***　[斯坦福 CS329Z 第 2 讲 · 开发者的大语言模型基础（全 176 页）](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf)　[系统提示与结构化输入输出 · 第 149–159 页](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=149)　[定位第 156 页](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=156)　在系统提示中找出任务要求、输入字段和输出格式。

***视频***　[斯坦福 CS329Z 第 2 讲 · 如何把输入消息和输出要求写成提示 · 1:07:11 起](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4031s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-5"></a>

**概念 1.5　上下文**　上下文是模型在一次生成中能够利用的全部输入，包括当前请求、系统指令、已有对话和工具返回的内容。**上下文窗口**限制了一次能容纳的词元数量。任务持续多轮时，系统需要选择保留哪些原始记录、哪些可以压缩成摘要，哪些留待需要时再读取[(斯坦福 CS329Z，第 7 讲)](../references.md#r102)。

![模型调用、上下文管理与工作记忆](../media/papers/memory-context.webp)

**图 1.5**　一次模型调用能使用的信息。[Stanford CS329Z，第 7 讲](https://web.stanford.edu/class/cs329z/slides/lecture07.pdf#page=17)

**案例　一次失败测试的上下文**　斯坦福讲义中的上下文管理器负责选择本轮输入。Claude Code 文档以修复失败测试为例[(Anthropic，Claude Code)](../references.md#r120)。 起初，模型知道用户的要求和可用工具。运行测试后，报错信息才进入上下文。根据报错找到并读取相关文件后，模型又能看到具体代码。项目中尚未读取的文件虽然保存在磁盘上，文件内容却还没有进入这一轮上下文。

<a name="lecture-1-5"></a>

<a name="lecture-1-5-focus"></a>

<!-- study 1.5 -->
***讲义***　[《Hello-Agents》 第 9 章 §9.1–9.2.3　什么是上下文工程](https://datawhalechina.github.io/hello-agents/#/chapter9/%E7%AC%AC%E4%B9%9D%E7%AB%A0%20%E4%B8%8A%E4%B8%8B%E6%96%87%E5%B7%A5%E7%A8%8B?id=_91-%e4%bb%80%e4%b9%88%e6%98%af%e4%b8%8a%e4%b8%8b%e6%96%87%e5%b7%a5%e7%a8%8b)　从图 9.1 开始，比较提示与上下文。重点看长任务怎样保留进度。

***课件***　[斯坦福 CS329Z 第 2 讲 · 开发者的大语言模型基础（全 176 页）](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf)　[上下文的选择、压缩与评测 · 第 160–176 页](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=160)　[定位第 162 页](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=162)　看历史记录和工具如何进入本轮输入，再比较不同的压缩办法。

***视频***　[斯坦福 CS329Z 第 2 讲 · 上下文工程 · 1:10:12 起](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=4212s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-6"></a>

**概念 1.6　上下文学习**　上下文学习指模型根据当前输入中的说明或示例识别任务，并把识别出的规律用到新的输入上。示例既能说明输入和输出之间的关系，也能规定回答的形式。这个过程发生在模型处理当前输入时，模型参数保持不变[(Brown et al., 2020)](../references.md#r106)。 换一组示例，同一个模型就可能表现出另一种行为。

![参数训练与输入内的任务示例](../media/papers/gpt3-icl.webp)

**图 1.6**　预训练和上下文学习的两个时间尺度。[GPT-3，图 1.1](https://arxiv.org/pdf/2005.14165#page=3)

**案例　同一组参数，三种任务**　GPT-3 论文图 1.1 用两组方向不同的箭头区分学习过程。横向箭头表示预训练时更新参数，纵向箭头表示在一段输入中利用前面的示例。三列依次示意加法、纠正字母顺序和英译法[(Brown et al., 2020)](../references.md#r106)。 如果问题涉及示例里没有的资料，怎样在回答前找到证据？

<a name="lecture-1-6"></a>

<a name="lecture-1-6-focus"></a>

<!-- study 1.6 -->
***讲义***　[《Hello-Agents》 第 3 章 §3.2.1　提示工程](https://datawhalechina.github.io/hello-agents/#/chapter3/%E7%AC%AC%E4%B8%89%E7%AB%A0%20%E5%A4%A7%E8%AF%AD%E8%A8%80%E6%A8%A1%E5%9E%8B%E5%9F%BA%E7%A1%80?id=_321-%e6%8f%90%e7%a4%ba%e5%b7%a5%e7%a8%8b)　读第（2）项，对照零样本、单样本和少样本提示，观察示例改变了什么。

***课件***　[斯坦福 CS329Z 第 9 讲 · 提示与模型优化（全 125 页）](https://web.stanford.edu/class/cs329z/slides/lecture09.pdf)　[少样本提示与示例顺序 · 第 12–22 页](https://web.stanford.edu/class/cs329z/slides/lecture09.pdf#page=12)　[定位第 14 页](https://web.stanford.edu/class/cs329z/slides/lecture09.pdf#page=14)　保持权重不变，比较示例排列顺序如何影响模型的回答。

***视频***　[斯坦福 CS329Z 第 9 讲 · 提示中的少量示例如何让模型学会任务 · 10:38 起](https://www.youtube.com/watch?v=e_m99aR7_3Q&t=638s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-7"></a>

**概念 1.7　检索增强生成**　检索增强生成（RAG）让模型在回答时使用外部资料。系统先把文档分成便于查找的片段，再建立**索引**。收到问题后，**检索器**找出相关片段，**生成器**结合这些片段和问题组织答案[(Lewis et al., 2020)](../references.md#r137)。 如果回答有误，先检查检索器有没有找到关键证据，再看模型是否正确使用了证据。

![查询编码器、段落索引、检索器和生成器如何配合](../media/papers/rag-lewis.jpg)

**图 1.7**　检索器为一个问题找到多段候选证据，生成器据此回答。[Lewis 等，图 1](https://arxiv.org/pdf/2005.11401#page=2)

**案例　答案从哪里来？**　沿图顶端的蓝色路径读。左侧输入的问题是“中耳由什么组成？”检索器查找与问题匹配的百科段落。中间的生成器分别根据候选段落预测答案，再按检索概率综合这些预测。右侧输出概括了中耳的结构[(Lewis et al., 2020)](../references.md#r137)。 如果机器人要查一份相机手册，检索过程也一样。它可以查到设备规格，但要知道刚才看到了什么，还要读取自己的观测记录。

<a name="lecture-1-7"></a>

<a name="lecture-1-7-focus"></a>

<!-- study 1.7 -->
***讲义***　[《Hello-Agents》 第 8 章 §8.3.1–8.3.2　RAG的基础知识](https://datawhalechina.github.io/hello-agents/#/chapter8/%E7%AC%AC%E5%85%AB%E7%AB%A0%20%E8%AE%B0%E5%BF%86%E4%B8%8E%E6%A3%80%E7%B4%A2?id=_831-rag%e7%9a%84%e5%9f%ba%e7%a1%80%e7%9f%a5%e8%af%86)　沿图 8.5 分两遍读，先看资料怎样入库，再看提问后怎样找回证据。

***课件***　[斯坦福 CS329Z 第 3 讲 · 检索增强生成（全 63 页）](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf)　[检索增强生成的动机与流程 · 第 10–21 页](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=10)　[定位第 16 页](https://web.stanford.edu/class/cs329z/slides/lecture03.pdf#page=16)　顺着问题看检索器返回的文档怎样进入生成模型。第 22 页起讲分块与索引。

***视频***　[斯坦福 CS329Z 第 3 讲 · 沿原图追踪 RAG 的查询、检索与生成 · 11:13 起](https://www.youtube.com/watch?v=psLc-46GqY0&t=673s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-8"></a>

**概念 1.8　记忆**　记忆是智能体保存、组织和重新利用先前信息的机制。**工作记忆**承载当前决策需要的信息，**长期记忆**可以跨越多轮交互甚至不同任务保留记录[(斯坦福 CS329Z，第 7 讲)](../references.md#r102)。 当新问题出现时，检索机制决定哪些记录值得进入本轮上下文。Generative Agents 的检索综合考虑相关性、重要性和距离上次访问的时间[(Park et al., 2023)](../references.md#r135)。

![记忆写入、检索和调用轨迹](../media/papers/abot-memory.webp)

**图 1.8a**　多模态记忆如何进入决策。[ABot-AgentOS，图 3](https://arxiv.org/pdf/2607.10350v3#page=9)

**案例　从观测到可检索的记录**　沿图中的绿色箭头看，系统把带有来源的观察写入记忆库。沿蓝色箭头返回，智能体只取回当前任务需要的证据。下图展示了这一过程怎样帮助机器人回答“照片中的狗更像谁家的狗”[(AMAP CV Lab, 2026)](../references.md#r134)。

![相机观测与两条宠物记录的检索分数](../media/papers/abot-pets.webp)

**图 1.8b**　用视觉线索检索带身份信息的记录。[ABot-AgentOS，图 4A](https://arxiv.org/pdf/2607.10350v3#page=12)

定位到图中间的两条候选记录。蓬松的被毛、直立的耳朵等线索让 Amy 的凯恩梗得分 0.82，Lena 的马尔济斯犬得分 0.41。分数表示这次检索的匹配程度[(AMAP CV Lab, 2026)](../references.md#r134)。 模型之所以能说出主人的名字，是因为旧记录里已经把照片和主人关联起来。

<a name="lecture-1-8"></a>

<a name="lecture-1-8-focus"></a>

<!-- study 1.8 -->
***讲义***　[《Hello-Agents》 第 8 章 §8.2.1–8.2.5　记忆系统的工作流程](https://datawhalechina.github.io/hello-agents/#/chapter8/%E7%AC%AC%E5%85%AB%E7%AB%A0%20%E8%AE%B0%E5%BF%86%E4%B8%8E%E6%A3%80%E7%B4%A2?id=_821-%e8%ae%b0%e5%bf%86%e7%b3%bb%e7%bb%9f%e7%9a%84%e5%b7%a5%e4%bd%9c%e6%b5%81%e7%a8%8b)　先读图 8.4，再到 8.2.5 比较四类记忆。中间的接口实现可留到实践时看。

***课件***　[斯坦福 CS329Z 第 7 讲 · 智能体的记忆架构（全 103 页）](https://web.stanford.edu/class/cs329z/slides/lecture07.pdf)　[工作记忆、情景记忆、语义记忆与程序记忆 · 第 14–22 页](https://web.stanford.edu/class/cs329z/slides/lecture07.pdf#page=14)　[定位第 17 页](https://web.stanford.edu/class/cs329z/slides/lecture07.pdf#page=17)　对照第 17–20 页，区分本轮输入、过往经历、事实和可复用的操作方法。

***视频***　[斯坦福 CS329Z 第 7 讲 · 从工作记忆到情景、语义与程序性记忆 · 06:42 起](https://www.youtube.com/watch?v=qh5tP6PBZ6U&t=402s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-9"></a>

**概念 1.9　推理**　推理是依据已知条件和证据，运用它们之间的关系得出结论的过程。求解时，需要辨认哪些信息与问题有关，哪些量还须从已知条件中推出，再检查所得结论是否满足原来的限制。如果已有证据容许多种解释，还要区分哪些结论已经成立，哪些仍需观察或实验来检验。

![同一问题的直接作答和凭已有知识进行的多步推理](../media/lectures/intro/035.webp)

**图 1.9a**　只依靠模型已有知识，一处错误的前提会影响整个推导。[斯坦福 CS329Z，智能体系统导论](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=35)

**案例　问题中藏着哪条前提？**　题目问的是，除了 Apple Remote，还有什么设备能控制它最初配套的软件？先得查清这款软件叫什么，才能推断另一种控制方式。第一种回答把软件猜成了 Apple TV。即使接下来的每一步都围绕这个猜想展开，也答错了问题。

![模型通过两轮检索确定软件名称和控制方式](../media/lectures/intro/036.webp)

**图 1.9b**　每次搜索都返回新证据，下一步查询随之改变。[斯坦福 CS329Z，智能体系统导论](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=36)

检索结果把软件定位为 **Front Row**。模型又查了这个软件的控制方式，才得到“键盘功能键”这个答案[(Yao et al., 2023)](../references.md#r33)。 把中间推导写出来，读者就能看见哪一步缺少证据。

<a name="lecture-1-9"></a>

<a name="lecture-1-9-focus"></a>

<!-- study 1.9 -->
***讲义***　[《Hello-Agents》 第 4 章 §4.2.1　ReAct 的工作流程](https://datawhalechina.github.io/hello-agents/#/chapter4/%E7%AC%AC%E5%9B%9B%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E7%BB%8F%E5%85%B8%E8%8C%83%E5%BC%8F%E6%9E%84%E5%BB%BA?id=_421-react-%e7%9a%84%e5%b7%a5%e4%bd%9c%e6%b5%81%e7%a8%8b)　先看图 4.1，分辨哪些信息来自模型的推断，哪些需要向环境求证。

***课件***　[斯坦福 CS329Z 第 1 讲 · 智能体系统导论（全 71 页）](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf)　[推理、行动与反思 · 第 33–43 页](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=33)　[定位第 35 页](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf#page=35)　对比同一道题只凭已有信息和查过资料再作答时的推理过程。

***视频***　[斯坦福 CS329Z 第 1 讲 · 推理、规划与外部证据 · 28:19 起](https://www.youtube.com/watch?v=DGI4vucR71w&t=1699s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-10"></a>

**概念 1.10　思维链**　思维链是从问题到答案的一系列中间推理步骤。少样本思维链提示在示例中把这些步骤连同答案一起呈现，引导模型分步求解[(Wei et al., 2022)](../references.md#r122)。 写出的步骤便于检查计算和逻辑，但模型生成的解释有时会遗漏真正影响其答案的因素[(Turpin et al., 2023)](../references.md#r123)。 评价一段推导时，还需要核对前提和结论。

![标准提示和思维链提示的示范与输出](../media/papers/cot-demo.webp)

**图 1.10**　给出答案与展示求解步骤。[Wei 等，图 1](https://arxiv.org/pdf/2201.11903#page=1)

**案例　改变示范，保留问题**　思维链提示论文图 1 的左右两栏都先用网球题作示范，再让模型解苹果题。左栏只示范答案，模型给出错误结果 27。右栏蓝色部分补上网球题的推导，绿色部分是模型对新题的作答，先从 23 个苹果中减去 20 个，再加上新买的 6 个，得到 9 个[(Wei et al., 2022)](../references.md#r122)。

<a name="lecture-1-10"></a>

<a name="lecture-1-10-focus"></a>

<!-- study 1.10 -->
***讲义***　[《Hello-Agents》 第 3 章 §3.2.1　提示工程](https://datawhalechina.github.io/hello-agents/#/chapter3/%E7%AC%AC%E4%B8%89%E7%AB%A0%20%E5%A4%A7%E8%AF%AD%E8%A8%80%E6%A8%A1%E5%9E%8B%E5%9F%BA%E7%A1%80?id=_321-%e6%8f%90%e7%a4%ba%e5%b7%a5%e7%a8%8b)　读第（5）项，比较同一道题直接回答与分步求解时使用的提示。

***课件***　[斯坦福 CS329Z 第 2 讲 · 开发者的大语言模型基础（全 176 页）](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf)　[思维链、推理模型与多次采样 · 第 137–148 页](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=137)　[定位第 139 页](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=139)　对照同一个问题的两种提示，找出示例中增加的中间步骤。

***视频***　[斯坦福 CS329Z 第 2 讲 · 思维链与推理计算 · 59:56 起](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=3596s)
<!-- /study -->

<!-- /concept -->

<a name="concept-1-11"></a>

**概念 1.11　推理模型**　推理模型是经过专门训练、能在生成最终答案前投入更多计算进行多步求解的语言模型。它可以把问题分解为子问题，在发现疑点时检验并修订中间结论。思维链提示改变的是模型当下读到的内容，推理模型的训练则会更新参数。训练系统可以根据能核验的答案给予奖励，让模型逐渐学会哪些解法更有效[(DeepSeek-AI, 2025)](../references.md#r107)。

![R1-Zero 在解方程时回到原式重新核对](../media/papers/deepseek-r1.webp)

**图 1.11**　训练中出现的复核行为。[DeepSeek-R1，表 2](https://arxiv.org/pdf/2501.12948#page=5)

**案例　什么时候需要重新检查**　DeepSeek-R1 论文表 2 记录了训练中一个版本的 R1-Zero 求解根式方程的片段。模型连续平方得到四次方程，随后又回到原式，重新检查第一次平方后的等式[(DeepSeek-AI, 2025)](../references.md#r107)。 这次复核需要的信息都在题目中。如果必须取得新的实验结果，就要借助[工具调用](./tools.md)。

<a name="lecture-1-11"></a>

<a name="lecture-1-11-focus"></a>

<!-- study 1.11 -->
***讲义***　[《Hello-Agents》 第 11 章 §11.2.1–11.2.2　GSM8K 数学推理数据集](https://datawhalechina.github.io/hello-agents/#/chapter11/%E7%AC%AC%E5%8D%81%E4%B8%80%E7%AB%A0%20Agentic-RL?id=_1121-gsm8k-%e6%95%b0%e5%ad%a6%e6%8e%a8%e7%90%86%e6%95%b0%e6%8d%ae%e9%9b%86)　读数学题和奖励函数的例子，理解训练时怎样检验答案。它只涉及推理模型的训练。

***课件***　[斯坦福 CS329Z 第 2 讲 · 开发者的大语言模型基础（全 176 页）](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf)　[思维链、推理模型与多次采样 · 第 137–148 页](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=137)　[定位第 140 页](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf#page=140)　看推理模型如何为中间计算分配预算，再比较第 145 页的重复采样。

***视频***　[斯坦福 CS329Z 第 2 讲 · 推理模型如何通过专门训练学会复核 · 1:00:45 起](https://www.youtube.com/watch?v=Vr1NzH8bT44&t=3645s)
<!-- /study -->

<!-- /concept -->

<a name="slides"></a>

<!-- slides -->
[按概念查看课件](../appendix/slides.md)
