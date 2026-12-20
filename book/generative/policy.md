# 动作序列的生成与执行

物块偏转后，机器人还沿着原来的方向推吗？先从录像里辨认接触点，再对照论文的时间轴，看一段预测怎样被分次执行。

<a name="video-04-pusht"></a>

<!-- video 04-pusht -->
[▶ Diffusion Policy 推动 T 形块 · 00:09](../media/04-pusht.mp4)　[按时间点观察](https://enyandai.github.io/embodied-agents-guide/generative/policy/#video-04-pusht)

## 多种动作都合理时

两条示范轨迹分别从上下两侧绕过障碍物。若它们关于起终点连线对称，在相同时刻逐点取平均，所得轨迹恰好穿过障碍物。

![两条绕障轨迹](../media/two-modes.png)

<a name="fig-2-3"></a>

**图 2.3**　两条可行路径与它们的逐点平均。圆盘表示障碍物。

<a name="blend"></a>

<!-- lab blend -->
[互动算例 · 把两条路径逐点混合](https://enyandai.github.io/embodied-agents-guide/generative/policy/#blend)

若这两种示范等可能出现，逐点预测且使平方损失最小的解就是平均轨迹。要从多种可行方式中生成一种，可以学习示范动作的条件分布[10](../references.md#r10)。

## 预测多步，只执行其中几步

![观测、预测与执行区间](../media/dppaper.png)

<a name="fig-2-4"></a>

**图 2.4**　上方为观测，下方深色部分为实际执行的动作。引自[Chi 等人（2023），图 2a](https://arxiv.org/pdf/2303.04137#page=3)。

在 Diffusion Policy[28](../references.md#r28) 中，给定最近的观测，模型对一段动作序列去噪。在[图 2.4](../generative/policy.md#fig-2-4) 的示意中，策略本轮执行 $a_t$ 到 $a_{t+3}$，在 $t+4$ 时根据新画面重新预测。若物体在此期间移动，下一段动作便有机会随之改变。

VLA 指明模型使用的输入与输出，扩散则是一种生成方法。以图像和语言为条件的策略，同样可以通过去噪生成动作。

## 本节自检

对照图 2.4，用两种颜色分别标出“预测了哪些动作”和“真正执行了哪些动作”。说明为什么剩余动作可以舍弃。

需要时补读　[均值与平方损失](../appendix/math.md)[44](../references.md#r44)。
