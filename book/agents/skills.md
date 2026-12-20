# 技能（Skills）

同一次抓瓶实验，分析日志和执行抓取会用到两类**技能**（Skill）。

- **软件技能**　在 `SKILL.md` 里写明何时使用、怎样分析日志。例如，找出每条“抓空”的回执，列出此前最近一次定位和移动的结果。换一份日志，智能体还能照着步骤调用工具。[101](../references.md#r101)
- **机器人技能**　大模型发出一次抓取请求，控制策略就能根据连续的观测，引导机械臂对准瓶身、合拢手指并抬起水瓶。[35](../references.md#r35)[36](../references.md#r36)

## 先用哪项机器人技能？

在 SayCan 中，语言模型根据指令和已选过的步骤，给每项技能的**任务相关性**打分。[价值函数](../rl/planning.md)根据当前场景估计**技能可行性**，也就是机器人现在有多大把握做成。两项分数相乘，就能给候选技能排序。[36](../references.md#r36)[91](../references.md#r91)

<a name="video-06-saycan"></a>

<!-- video 06-saycan -->
[▶ SayCan 清理洒出的饮料 · 00:59](../media/06-saycan.mp4)　[按时间点观察](https://enyandai.github.io/embodied-agents-guide/agents/skills/#video-06-saycan)

把任务换成“拿一罐可乐”。可乐还够不着时，先走到桌边可能更合适。下面固定语言分数，只提高抓取的可行性。调到多少时，抓取会排在走到桌边之前？

<a name="saycan"></a>

<!-- lab saycan -->
[互动算例 · 走近桌子，技能排序会改变吗？](https://enyandai.github.io/embodied-agents-guide/agents/skills/#saycan)

<a name="slides"></a>

<!-- slides -->
[AIAA5032 课件](../appendix/slides.md)　[W12 p.76](../media/aiaa5032/w12-076.jpg) · [W4 p.10](../media/aiaa5032/w04-010.jpg)
