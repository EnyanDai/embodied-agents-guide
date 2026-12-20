# 智能体

“拿起桌上的水瓶。”相机拍到水瓶，机械臂能伸手去抓。谁来决定下一步该做什么，又怎样判断任务完成了？[2](../references.md#r02)[29](../references.md#r29)

## 大模型智能体怎样拿起水瓶？

大语言模型读到指令，可以先调用定位工具，再把水瓶的位置交给抓取技能。在这个例子里，“大模型”说明谁在选下一步，“具身”说明智能体怎样通过身体和环境交互。同一台机器人可以兼具这两个特点。[32](../references.md#r32)[36](../references.md#r36)

看 OpenArmX 的实机录像。手指合拢后，留意水瓶有没有离开桌面。若手已抬起，水瓶还在原处，智能体该重新定位还是报告完成？

<a name="video-01-openarmx"></a>

<!-- video 01-openarmx -->
[▶ OpenArmX 抓瓶 · 00:22](../media/01-openarmx.mp4)　[按时间点观察](https://enyandai.github.io/embodied-agents-guide/agents/intro/#video-01-openarmx)

## 抓取技能可以怎样学？

一种做法是让**强化学习智能体**反复尝试，根据抓稳或滑落得到的奖励改进控制策略。训练好以后，大模型可以决定何时抓取，控制策略决定手腕和手指怎样动。[55](../references.md#r55)

<a name="comparison"></a>

<!-- comparison -->
[大模型智能体与强化学习智能体的协作示意](https://enyandai.github.io/embodied-agents-guide/agents/intro/#comparison)

想知道一次抓取的结果怎样影响以后的动作，见 [2.1 强化学习智能体](../rl/return.md)。

<a name="slides"></a>

<!-- slides -->
[AIAA5032 课件](../appendix/slides.md)　[W4 p.2](../media/aiaa5032/w04-002.jpg) · [W4 p.4](../media/aiaa5032/w04-004.jpg) · [W12 p.86](../media/aiaa5032/w12-086.jpg) · [W12 p.87](../media/aiaa5032/w12-087.jpg) · [W4 p.11](../media/aiaa5032/w04-011.jpg)
