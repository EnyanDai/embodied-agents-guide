# 工具调用（Tool Use）

把桌面划成一排格子。读一次定位水瓶的**工具调用**，看看模型和程序各做了什么。[103](../references.md#r103)

1. 模型提出请求 `locate("水瓶")`。`locate` 是工具名，`"水瓶"` 是**调用参数**。[45](../references.md#r45)
2. 定位程序查看当前场景，查找水瓶。
3. 程序返回“水瓶在第 2 格”。这条**工具回执**进入上下文，模型据此提出移动请求 `move(2)`。

“夹爪已到第 2 格”这条回执只能确认夹爪的位置。试着在定位和抓取之间挪动水瓶。要确认水瓶还在原处，该调用哪个工具？

<a name="tools"></a>

<!-- lab tools -->
[互动算例 · 瓶子移动后，下一步选什么？](https://enyandai.github.io/embodied-agents-guide/agents/tools/#tools)

**选读**　AutoGen 可以让不同的智能体分别提出请求和执行操作。对照伯克利课程 20:39[84](../references.md#r84) 和论文图 2[86](../references.md#r86)，找出一条请求和对应的回执。

<a name="slides"></a>

<!-- slides -->
[AIAA5032 课件](../appendix/slides.md)　[W4 p.12](../media/aiaa5032/w04-012.jpg) · [W12 p.86](../media/aiaa5032/w12-086.jpg)
