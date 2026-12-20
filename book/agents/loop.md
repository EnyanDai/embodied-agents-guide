# 执行循环（Agentic Loop）

夹爪到了第 2 格，却抓了个空。像 DeepSeek-R1 这样的**推理模型**（Reasoning Model）可以分析记录，提出“水瓶可能被挪过”的猜测。要确认它现在的位置，还得再调用一次[定位工具](./tools.md#tools)。[107](../references.md#r107)[108](../references.md#r108)

模型请求定位，程序查到水瓶的新位置并传回模型。模型据此决定夹爪下一步移到哪里。这样把行动和反馈一轮轮接起来，就形成了**执行循环**。**ReAct** 是其中一种做法，让模型交替推理和行动，根据新观测修正计划。[32](../references.md#r32)[33](../references.md#r33)

## 失败后从哪一步重试？

在 Inner Monologue 的实机演示中，任务是把可乐放进最上面的抽屉。两次干扰发生后，先暂停录像，看看哪些步骤仍然有效。[37](../references.md#r37)

<a name="video-05-inner-monologue"></a>

<!-- video 05-inner-monologue -->
[▶ Inner Monologue 开抽屉与取罐 · 00:54](../media/05-inner-monologue.mp4)　[按时间点观察](https://enyandai.github.io/embodied-agents-guide/agents/loop/#video-05-inner-monologue)

- **第 15 秒**　抽屉还关着，机器人得再试一次开抽屉。
- **第 36 秒**　有人把可乐放回了台面。抽屉还开着，机器人只需重新取罐再放进去。

设计自己的循环时，可以设两种**停止条件**。确认可乐已放进指定抽屉，就报告完成。重试次数用完仍未成功，就说明卡在哪一步。

对照[编程智能体的调试记录](./coding.md)，哪条测试反馈相当于“抽屉还关着”？

<a name="slides"></a>

<!-- slides -->
[AIAA5032 课件](../appendix/slides.md)　[W4 p.13](../media/aiaa5032/w04-013.jpg) · [W4 p.12](../media/aiaa5032/w04-012.jpg) · [W12 p.58](../media/aiaa5032/w12-058.jpg)
