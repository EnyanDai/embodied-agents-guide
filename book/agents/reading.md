# 课程与文献导读

先读一条工具调用记录。遇到不熟悉的概念，再选一份资料对照。

## 第 1 周　读懂一次调用

- [1.1 智能体](./intro.md)　观测与行动见北大 2.2–2.4[2](../references.md#r02)、CS188 §1.1[29](../references.md#r29) 或伯克利 01:43[32](../references.md#r32)。
- [1.2 提示与上下文](./context.md)　跟清华 4-5[30](../references.md#r30) 写提示。上下文见斯坦福第 7 讲第 17 页[102](../references.md#r102)，示例的作用见 GPT-3 图 1.2[106](../references.md#r106)。
- [1.3 工具调用](./tools.md)　在 AutoGen 图 2[86](../references.md#r86) 中找请求与回执。对照伯克利 20:39[84](../references.md#r84) 或讲义第 20 页[85](../references.md#r85)。

## 第 2 周　跟踪任务的执行过程

- [1.4 执行循环](./loop.md)　推理模型看斯坦福 12:43[108](../references.md#r108)。对照 ReAct 图 1[33](../references.md#r33)、伯克利 12:39[32](../references.md#r32) 或讲义第 20–22 页[87](../references.md#r87)，找出改变下一步的观测。
- [1.5 技能](./skills.md)　软件技能看规范[101](../references.md#r101)。机器人技能看上交第 15 讲[35](../references.md#r35) 或斯坦福 18:05[91](../references.md#r91)，排序见 SayCan 算法 1[36](../references.md#r36)。
- [1.6 运行框架](./harness.md)　如何记录和处理失败，见斯坦福第 5 讲第 125 页[93](../references.md#r93) 或伯克利 50:23[88](../references.md#r88)。

## 按兴趣选读

- **调程序**　用[调试记录](./coding.md)对照伯克利讲义[89](../references.md#r89)、SWE-agent §3[90](../references.md#r90) 和 Toolformer 表 1[34](../references.md#r34)。
- **做评测**　对照[执行反馈与评测](./evaluation.md)读 Inner Monologue 表 3[37](../references.md#r37)。设计实验看伯克利录像[38](../references.md#r38) 或讲义[51](../references.md#r51)。
- **复用和改进程序**　先看 OpenRUA 中智能体怎样通过接口操作机器人（Robot-Use Agent，RUA）[39](../references.md#r39)，再看 Voyager 怎样积累技能[105](../references.md#r105)。想了解递归自我改进（RSI），可以读 STOP 如何改进代码优化程序[40](../references.md#r40)，再看斯坦福 CS329A[49](../references.md#r49)。
