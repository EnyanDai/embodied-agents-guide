# 选读　世界模型与 SuperMimic

人形机器人急停时，地面突然变滑，脚会向前滑多远？**世界模型**可以预测动作的后果。基于模型的强化学习还能利用这些预测改进策略。[69](../references.md#r69)[70](../references.md#r70)

<a name="video-02-supermimic"></a>

<!-- video 02-supermimic -->
[▶ SuperMimic 急停与打滑 · 00:13](../media/02-supermimic.mp4)　[按时间点观察](https://enyandai.github.io/embodied-agents-guide/rl/models/#video-02-supermimic)

在 **SuperMimic** 的仿真对照中，蓝色残影表示预测姿态。模型已知地面摩擦信息。急停时，预测的脚部位置与仿真结果是否重合？[71](../references.md#r71)

## 沿着论文图 2 看一轮训练

1. **在仿真中采样**　当前策略控制机器人跟踪参考动作，把状态转移存入回放池。
2. **训练世界模型**　从回放池抽取连续几步，按记录的动作预测运动，再用仿真结果校正模型。
3. **训练控制策略**　固定世界模型的参数，预测接下来 32 个控制步的运动。结合跟踪奖励和评论家估计的后续价值，通过模型反向传播，更新策略。[12](../references.md#r12)

对照 [PPO](./ppo.md) 看两种方法怎样利用反馈。PPO-Clip 根据采样动作的优势和概率比更新策略。SuperMimic 则借助**可微世界模型**，计算调整前几步动作会怎样影响后面的预测回报。

<a name="slides"></a>

<!-- slides -->
[AIAA5032 课件](../appendix/slides.md)　[W6 p.28](../media/aiaa5032/w06-028.jpg) · [W6 p.31](../media/aiaa5032/w06-031.jpg) · [W6 p.32](../media/aiaa5032/w06-032.jpg)
