# SayCan 机器人操作案例

给机器人一句“把可乐拿过来”，为什么它可能先走到桌子旁？在 SayCan 中，语言模型判断哪项技能有助于完成任务，价值函数估计这一步在当前环境下有多大把握成功。两项分数相乘，得到候选技能的排序[(Ahn et al., 2022)](../references.md#r36)[(Ichter，斯坦福讲座)](../references.md#r91)。

<a name="video-06-saycan"></a>

<!-- video 06-saycan -->
[▶ SayCan 清理洒出的饮料 · 00:59](../media/06-saycan.mp4)　[按时间点观察](https://enyandai.github.io/embodied-agents-guide/agents/skills/#video-06-saycan)

录像中，机器人要清理洒出的饮料。下面换成取可乐的算例，固定语言分数，只提高抓取的可行性。调到多少时，抓取会排在走到桌边之前？

<a name="saycan"></a>

<!-- lab saycan -->
[互动算例 · 走近桌子，技能排序会改变吗？](https://enyandai.github.io/embodied-agents-guide/agents/skills/#saycan)
