# 课程与文献导读

开抽屉后，程序需要得到一个回答，抽屉究竟开了没有。读完这一章，应能沿一次调用追到真实结果，并说明哪条反馈改变了下一次选择。

## 两周阅读次序

| 周次与概念 | 先看或先读 | 对照实验 | 按需补读 |
| --- | --- | --- | --- |
| 第 6 周 · 智能体和提示 | 北大 2.2–2.4[2](../references.md#r02)，清华 4-5 提示模板[30](../references.md#r30) | 将任务、观测和可调用的技能分别写下。 | 伯克利导论录像[32](../references.md#r32)、CS188 §1.1[29](../references.md#r29)、提示综述[31](../references.md#r31) |
| 第 6 周 · 工具调用与技能 | 上交大第 15 讲 I[35](../references.md#r35)，ReAct 图 1[33](../references.md#r33)，SayCan 算法 1[36](../references.md#r36) | 给每次技能调用写出参数、返回值和重试条件。 | Toolformer 表 1[34](../references.md#r34)，CS224N 第 10 讲[20](../references.md#r20) |
| 第 7 周 · 反馈与评估 | Inner Monologue 表 3[37](../references.md#r37)，伯克利评测录像[38](../references.md#r38) | 对照两次干扰，说明为什么一处重开抽屉，另一处要重新找罐子。 | 评测讲义第 82–85 页[51](../references.md#r51) |
| 第 7 周 · 运行框架 | 重放 §3.4 迟到的回执，自己给两次请求编号 | 找出哪条规则能防止旧位置覆盖新位置。 | OpenRUA[39](../references.md#r39)、STOP[40](../references.md#r40) 及 CS329A[49](../references.md#r49) 选读 |

## 论文先读哪一部分

**ReAct[33](../references.md#r33) → SayCan[36](../references.md#r36) → Inner Monologue[37](../references.md#r37)。** 先沿 ReAct 图 1 找到一次行动之后新增的观测。再看 SayCan，回答为何当前做不到的技能会被排到后面。最后对照 Inner Monologue 表 3，逐列写下规划器多知道了什么。三篇论文分别帮助你读懂一次循环、一次选择和一次受干扰的测试。

**进阶问题。** 若可用技能变少，要给智能体补哪些接口？看 OpenRUA 图 2[39](../references.md#r39)。若要改变写程序的方法，读 STOP 算法 1[40](../references.md#r40)。这两个方向可以留到个人项目后，不影响前七周的进度。

## 对照讲义逐页读

以下是从基础概念到代码的路线。先挑最难解释的一条调用记录，再查相应段落。

伯克利的[Agentic AI](https://rdi.berkeley.edu/agentic-ai/f25) 从模型怎样接入环境讲起。斯坦福 CS224N 则给出一次次调用模型、执行操作和记录结果的程序。读这两份材料时，可以用“把可乐拿来”这条指令，写出从第一次观察到最后递送的完整记录。

### 一　观测与行动

先读伯克利 CS188 [第 1.1 节](https://inst.eecs.berkeley.edu/~cs188/textbook/search/agents.html)，再看 Dawn Song 的[导论第 6 页](https://rdi.berkeley.edu/agentic-ai/slides/introduction_25.pdf#page=6)。在图上分别找出用户的回答、相机的画面和夹爪动作所经过的位置。斯坦福 CS224N 第 10 讲[第 29–31 页](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture10-rag-agents.pdf#page=29)把语言模型放进这样的交互过程。提示的组成见 [The Prompt Report 第 1.2.1 节](https://arxiv.org/pdf/2406.06608#page=5)。

### 二　工具与执行循环

第 10 讲[第 34–37 页](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture10-rag-agents.pdf#page=34)与 ReAct [图 1](https://arxiv.org/pdf/2210.03629#page=2)说明观测怎样改变下一步。再将[第 55–57 页](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture10-rag-agents.pdf#page=55)与 Toolformer [表 1](https://arxiv.org/pdf/2302.04761#page=5)对读，区分工具的参数与返回值。最后看[第 70–72 页](https://web.stanford.edu/class/cs224n/slides_w26/cs224n-2026-lecture10-rag-agents.pdf#page=70)的程序。把执行代码的工具换成机器人的技能，在算法 3.1 中找出选择操作、执行和记录结果的步骤。

### 三　语言模型怎样调用技能

斯坦福 CS224R 第 15 讲[第 6–9 页](https://cs224r.stanford.edu/slides/15_cs224r_hierarchy_2026.pdf#page=6)讲任务分层，[第 27–28 页](https://cs224r.stanford.edu/slides/15_cs224r_hierarchy_2026.pdf#page=27)给出机器人使用语言子目标的例子。再读 SayCan [图 3 与算法 1](https://arxiv.org/pdf/2204.01691#page=5)，照[表 3.1](../agents/skills.md#table-3-1) 的办法比较候选技能，区分任务相关性与当前执行的可能性。

### 四　反馈与评测

对照 Inner Monologue 的[图 1](https://arxiv.org/pdf/2207.05608#page=2)、[图 2](https://arxiv.org/pdf/2207.05608#page=4)和[表 3](https://arxiv.org/pdf/2207.05608#page=7)，找出每组实验给规划器增加的信息。选题时，按照伯克利[评测讲义第 82–85 页](https://rdi.berkeley.edu/agentic-ai/slides/LLM%20Agent%20Evaluations%20%26%20Project%20Overview.pdf#page=82)分别写下任务、工具、指标与测试情形。另可参考[实机演示](https://innermonologue.github.io/)。

### 选读　两个研究问题

OpenRUA 的[图 1](https://arxiv.org/pdf/2610.02459#page=2)与[图 2](https://arxiv.org/pdf/2610.02459#page=4)讨论直接调用机器人接口的智能体（RUA）。递归自我改进（RSI）则关心改进程序的方法本身能否继续改进。读 STOP [算法 1](https://arxiv.org/pdf/2310.02304#page=4)与[图 4](https://arxiv.org/pdf/2310.02304#page=5)时，留意哪些参数保持不变。延伸阅读见斯坦福[CS329A 第 4、5、7 讲](https://cs329a.stanford.edu/)。

准备做[选题 C2](../agents/projects.md#c2) 时，可以先重读[§1.4](../rl/rewards.md)。训练阶段改变奖励，下一轮学到的控制策略可能随之改变。部署阶段则可冻结同一套控制策略，只改变语言模型何时要求重新定位。两次实验各自保留哪些条件，决定了最后能把改进归因给谁。

## 章末练习

给一次失败写两条后续记录。一条沿用旧位置，一条重新定位。两条记录最多调用相同次数的工具。把它们当作 [C2](../agents/projects.md#c2) 的第一组测试。
