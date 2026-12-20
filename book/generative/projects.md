# 研究选题

两条指令可以用词不同却指向同一物体。同样，两条运动轨迹也可以形状不同却完成同一次操作。以下两个选题分别研究语言和运动中允许存在的差异。

<a name="b1"></a>

## B1　指令改写中的目标一致性

把蓝杯放在左侧、粉杯放在右侧，拍下第一张照片。交换位置，拍下第二张。给语言模型一条取物指令，请它写出若干含义相同的表达。[表 2.1](../generative/projects.md#table-2-1) 中的三条指令说明了只用一张照片检验的局限。

<a name="table-2-1"></a>

**表 2.1**　在两种摆放方式下，同一句指令所指的物体。

| 指令 | 蓝杯在左 | 蓝杯在右 |
| --- | --- | --- |
| 拿起蓝色杯子 | 蓝杯 | 蓝杯 |
| 把蓝色的那只杯子拿起来 | 蓝杯 | 蓝杯 |
| 拿起左边那只杯子 | 蓝杯 | 粉杯 |

一种改写方式只给原句，另一种先列出需要保留的物体属性。由未见过原句的同伴独立指出目标，允许回答“无法确定”。比较两种方式在新布局中的选对率与歧义率。人工评测中常见的偏差[51](../references.md#r51)见伯克利 Agentic AI [评测讲义第 19–20 页](https://rdi.berkeley.edu/agentic-ai/slides/LLM%20Agent%20Evaluations%20%26%20Project%20Overview.pdf#page=19)。个人作品可以是一套带有场景、指令和歧义说明的小型评测集。

<a name="b2"></a>

## B2　接近同一物体的多条路径

在 robomimic[48](../references.md#r48) 的[熟练操作者示范数据](https://robomimic.github.io/docs/datasets/robomimic_v0.1.html#proficient-human-ph)中选择仿真任务 Can（PH）的低维版本。参照[数据结构](https://robomimic.github.io/docs/datasets/overview.html#dataset-structure)与[轨迹回放说明](https://robomimic.github.io/docs/tutorials/dataset_contents.html#visualize-dataset-trajectories)，分别找出实际末端位置与控制指令。将罐子中心取为坐标原点，比较不同示范在抓取前的接近方向和手指合拢时机。

先用相近起点的示范制作轨迹叠加图。具备训练条件时，可按完整示范划分训练集和测试集，比较最近邻示范、平均轨迹和扩散模型生成的轨迹。若能在仿真中回放，进一步统计碰撞和抓稳的次数。仅有轨迹图时，结论限于路径的几何差异。

## 第一次尝试

B1 用手机拍摄两种布局即可起步。B2 只读低维坐标，先画图再考虑训练。两个选题都可以先完成一次不需要显卡的对照。

第 8 周只选一个问题。用[个人项目指南](../guide/project.md)里的对照表说明保持什么不变、只改什么、如何判断成败。
