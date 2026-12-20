# 十二周学习计划

每周约 4–6 小时。第 1–7 周按三个领域学习，第 8–12 周选定一个问题，独立完成一次对照研究。时间包含看录像、阅读、动手和讨论。

<!-- calendar -->
[选择第一周起始日，生成可分享的日期表](https://enyandai.github.io/embodied-agents-guide/guide/schedule/#calendar)

## 第 1 周　抓取与重试

**约 4 小时**　[§1.1 固定抓法的评价](../rl/return.md)

**研读**　看 OpenArmX 第 8 秒，再看上海交大第 3 讲 I[1](../references.md#r01)。读《动手学强化学习》§3.3[4](../references.md#r04)，或从 [13:05](https://www.youtube.com/watch?v=E3f2Camj0Is&t=785s) 看 CS234 的对应讲解[5](../references.md#r05)。按需补期望[46](../references.md#r46)。

**本周记录**　画出接近、对准、抓稳的转移图，算一次成功和一次重试的回报。

**自检**　解释每次抓稳概率 0.8，允许重试时价值为何约为 0.955。

## 第 2 周　动作选择与更新

**约 5 小时**　[§1.2 动作价值](../rl/decisions.md) · [§1.3 连续控制](../rl/control.md)

**研读**　看浙大 10.2–10.3[7](../references.md#r07)或上海交大第 6 讲 I[8](../references.md#r08)。用 CS188 §5.3.3[9](../references.md#r09) 核对 Q 学习。

**本周记录**　做一张两种抓法的比较表，手算一次 Q 值更新。

**自检**　指出成功率提高到多少时，额外调整一步才值得。

## 第 3 周　让语言模型参与训练

**约 5 小时**　[§1.4 奖励设计](../rl/rewards.md) · [第一章导读](../rl/reading.md)

**研读**　看 Eureka 转笔与论文图 2[12](../references.md#r12)。从 [26:28](https://www.youtube.com/watch?v=PDIxDhA9Z6Y&t=1588s) 看 CS224R 第 8 讲[13](../references.md#r13)的奖励学习案例。

**本周记录**　让同伴或语言模型提出一条新奖励，保留一个高分却失败的反例。

**自检**　区分训练奖励和独立验收条件。说明为什么仅重算得分还不能证明策略改进。

## 第 4 周　指令、图像与动作

**约 5 小时**　[§2.1 词元预测](../generative/language.md) · [§2.2 VLA](../generative/vla.md)

**研读**　依次看清华的分词[16](../references.md#r16)、语言建模[17](../references.md#r17)、注意力[21](../references.md#r21)，对照 OpenVLA 图 2[24](../references.md#r24)。

**本周记录**　交换两只杯子的位置，写下同一指令在两张图中分别指向哪里。

**自检**　标出从一个颜色词到一个动作分量的路径。

## 第 5 周　扩散与轨迹生成

**约 5 小时**　[§2.3 扩散模型](../generative/diffusion.md) · [§2.4 动作序列](../generative/policy.md) · [第二章导读](../generative/reading.md)

**研读**　看上海交大扩散模型录像[25](../references.md#r25)，或选看 CS231n [30:52–36:08](https://www.youtube.com/watch?v=Edr4uZFh4EE&t=1852s)[26](../references.md#r26)。读 DDPM 图 6[27](../references.md#r27)，再读 Diffusion Policy 图 2a[28](../references.md#r28)。

**本周记录**　画出同一起点的两条绕障轨迹，标出预测时段和执行时段。

**自检**　说明逐点平均何时碰撞，以及为什么一段预测只先执行几步。

## 第 6 周　工具调用与技能选择

**约 5 小时**　[§3.1 执行循环](../agents/loop.md) · [§3.2 技能调用](../agents/skills.md)

**研读**　先看清华提示模板[30](../references.md#r30)和上海交大第 15 讲 I[35](../references.md#r35)。再从 [12:39](https://www.youtube.com/watch?v=RM6ZArd2nVc&t=759s) 看伯克利的 ReAct 讲解[32](../references.md#r32)，对照 ReAct 图 1[33](../references.md#r33)和 SayCan 算法 1[36](../references.md#r36)。

**本周记录**　写一次开抽屉的逐步记录，列出技能名、参数、回执和下一个动作。

**自检**　区分任务相关性与当前可行性。找出哪一步依赖了工具返回值。

## 第 7 周　干扰、重试与评测

**约 5 小时**　[§3.3 失败归因](../agents/evaluation.md) · [§3.4 运行框架](../agents/harness.md) · [第三章导读](../agents/reading.md)

**研读**　重看开抽屉录像的第 15、36 秒，读 Inner Monologue 表 3[37](../references.md#r37)。选看伯克利评测录像[38](../references.md#r38)。

**本周记录**　汇总两次失败，标出失效的信息、保留的事实与应重做的技能。

**自检**　能给出成功率的分母，解释迟到回执应该被记录还是直接采用。

## 第 8 周　确定一个研究问题

**约 4 小时**　[六个选题与难度](./project.md#topics)

**研读**　浏览各章末的两个题目。读 CS224R 第 18 讲[52](../references.md#r52)第 39 页，选出一个能在五周内回答的问题。

**本周记录**　提交一页计划。写明基准、唯一改动、指标和暂不使用的测试条件。

**自检**　同伴能用一句话复述你在比较什么。

## 第 9 周　跑通基准

**约 6 小时**　[基准与实验记录](./project.md#baseline)

**研读**　参照 [A1](../rl/projects.md#a1) 的手写控制器或使用自己的简单规则。读 [CS224R 第 18 讲第 46 页](https://cs224r.stanford.edu/slides/18_cs224r_frontiers_how_to_research_2026.pdf#page=46)。

**本周记录**　保留运行命令、参数、一条成功记录与一条失败记录。

**自检**　同伴用同一份输入能够复现你的结果。

## 第 10 周　第一次对照

**约 6 小时**　[对照与测试](./project.md#compare)

**研读**　参照 [B1](../generative/projects.md#b1) 的位置对调，读伯克利评测讲义[51](../references.md#r51)第 82–85 页。

**本周记录**　两种方法使用相同输入与预算。逐条保存结果，再汇总成表。

**自检**　能指出唯一改变的条件，超时和失败也计入总次数。

## 第 11 周　独立测试与失败分析

**约 5 小时**　[对照与测试](./project.md#compare)

**研读**　读 Data 8 §17.2[44](../references.md#r44)，按 [C1](../agents/projects.md#c1) 的思路换一批未参与调试的情形。

**本周记录**　冻结两种方法后再开测试集。报告成功次数、总次数与一个难以解释的反例。

**自检**　能分清调试结果和独立测试结果。把新发现的问题留给下一轮。

## 第 12 周　个人研究报告

**约 4 小时**　[展示与复现](./project.md#report)

**研读**　对照 [CS224R 第 18 讲第 50 页](https://cs224r.stanford.edu/slides/18_cs224r_frontiers_how_to_research_2026.pdf#page=50)，请同伴检查图表与结论能否一一对应。

**本周记录**　准备一段演示、一张对照表、一个失败案例和复现说明。

**自检**　指出结论在哪些条件下成立，以及下一次最值得补测什么。

## 每周怎样分配时间

以 5 小时为例，先花 1 小时看案例和一讲录像，再花 1 小时核对正文与论文图表。用 2 小时完成当周记录，最后 1 小时与同伴互查。基础不同，可以调整各部分用时。

四人可共用一组场景和一份数据。轮流演示与复核，每个人保留自己的问题、实验记录和结论。已有基础的同学可提前试做一个基准。
