# 扩散策略（Diffusion Policy）

推动 T 形块时，接触点偏一点，物块就可能转向。看录像中物块偏转的一刻。如果机器人继续照原计划推，下一步还会碰到原来的接触点吗？

<a name="video-04-pusht"></a>

<!-- video 04-pusht -->
[▶ Diffusion Policy 推动 T 形块 · 00:09](../media/04-pusht.mp4)　[按时间点观察](https://enyandai.github.io/embodied-agents-guide/generative/policy/#video-04-pusht)

## 预测一段，执行一部分

[OpenVLA](./vla.md) 逐个生成一次动作的分量。**Diffusion Policy** 以最近的图像和机器人位姿为条件，对一整段动作一起[去噪](./diffusion.md)。训练时给示范动作加噪，执行时从随机噪声生成一段新动作。[28](../references.md#r28)[82](../references.md#r82)

![左下是同一段动作的去噪过程，右侧时间轴上深蓝色的四格是本轮实际执行的动作](../media/dppaper.png)

<a name="fig-3-3"></a>

**图 3.3**　Diffusion Policy 论文图 2a[28](../references.md#r28)。左下三幅图展示去噪过程，右侧时间轴展示执行过程。

右上方的三个灰格是本轮的**观测时域**。下方长箭头标出**预测时域**，其中深蓝色四格是**执行时域**。图中机器人执行第 $t$ 到第 $t+3$ 步，到第 $t+4$ 步时根据最新观测重新规划。这种**滚动时域控制**既考虑前后几步的连贯性，又能根据物块的新朝向改变推法。

## 两条可行路径的平均值也可行吗？

同一障碍物，有人从上方绕过，有人从下方绕过。两组示范对应的动作分布可能出现两个峰。扩散策略能表示这样的**多峰动作分布**，每次采样得到一条路径。[83](../references.md#r83)

<a name="blend"></a>

<!-- lab blend -->
[互动算例 · 把两条路径逐点混合](https://enyandai.github.io/embodied-agents-guide/generative/policy/#blend)

把上方轨迹的占比从 0% 调到 50%，再调到 100%。中间的路径为何会碰撞？这个算例展示了逐点平均的风险。要检验生成的路径是否可行，还得[实际统计碰撞率](./projects.md#b2)。

<a name="slides"></a>

<!-- slides -->
[AIAA5032 课件](../appendix/slides.md)　[W11 p.154](../media/aiaa5032/w11-154.jpg) · [W11 p.157](../media/aiaa5032/w11-157.jpg)
