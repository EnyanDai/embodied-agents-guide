# 策略梯度与 Actor–Critic

手腕要转几度？可以让策略直接给出角度的概率分布，用**策略梯度**调整分布。[73](../references.md#r73)[75](../references.md#r75)

REINFORCE 在一次抓取结束后，用每一步之后的实际回报更新策略。假如这次瓶子正好摆得很稳，怎样判断动作究竟好不好？[62](../references.md#r62)

## 动作价值为正，优势也为正吗？

假设当前策略等概率选择两种抓法。侧抓的动作价值是 0.8，正抓是 0.4。按这套策略行动，状态价值就是 0.6。用它作**基线**，两种动作的**优势**分别是 +0.2 和 −0.2。[63](../references.md#r63)[64](../references.md#r64)

在这种 **Actor–Critic** 方法中，评论家估计状态价值，演员根据估计的优势调整策略，倾向于提高侧抓概率、降低正抓概率。讲义第 6–10 页[64](../references.md#r64)把这三个量放在一起比较。

**进阶**　[PPO](./ppo.md) 常用广义优势估计（GAE）综合多个时间步的反馈。读论文第 5 页[67](../references.md#r67)，找出其中用到的时序差分误差。

<a name="slides"></a>

<!-- slides -->
[AIAA5032 课件](../appendix/slides.md)　[W6 p.107](../media/aiaa5032/w06-107.jpg) · [W6 p.123](../media/aiaa5032/w06-123.jpg) · [W6 p.125](../media/aiaa5032/w06-125.jpg) · [W6 p.132](../media/aiaa5032/w06-132.jpg) · [W6 p.111](../media/aiaa5032/w06-111.jpg) · [W6 p.117](../media/aiaa5032/w06-117.jpg)
