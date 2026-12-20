# 自回归生成

“请把水倒进玻璃……”接下来是“杯”还是“瓶”？语言模型为词表里的每个词元预测一个条件概率。这就是**下一词元预测**（next-token prediction）。这里假设分词器把“杯”和“里”各切成一个词元。[16](../references.md#r16)[18](../references.md#r18)

## 从“玻璃”续写到“玻璃杯里”

假设接“杯”的概率是 0.7。在新的上文“请把水倒进玻璃杯”后，接“里”的概率是 0.6。根据**概率链式法则**，连续接出“杯”“里”的概率是 $0.7\times 0.6=0.42$。[17](../references.md#r17)[20](../references.md#r20)

**训练时**，预测“里”用的是原文中的“杯”。借助[因果掩码](./transformer.md)，模型可以并行计算各位置的交叉熵损失。对照 GPT 论文 §3.1 式（1），找出每一项用到的上文。[19](../references.md#r19)

**生成时**，若第一步选了“瓶”，第二步就得根据“请把水倒进玻璃瓶”重新计算概率。每次把输出接回上文，直到遇到结束词元或达到长度上限。[78](../references.md#r78)[79](../references.md#r79)

<a name="softmax"></a>

<!-- lab softmax -->
[互动算例 · 从词元分数到概率](https://enyandai.github.io/embodied-agents-guide/generative/language/#softmax)

算例只保留“杯”和“瓶”。先把两个分数同时加 3，再只提高“杯”的分数。哪次会改变概率？这里 softmax 比较的是候选词元，[注意力](./attention.md)里它比较的是候选位置。

[OpenVLA](./vla.md) 把动作也写成词元，逐个预测。另一条路线是从随机噪声开始，逐步修改整个样本，见[扩散模型](./diffusion.md)。

<a name="slides"></a>

<!-- slides -->
[AIAA5032 课件](../appendix/slides.md)　[W12 p.5](../media/aiaa5032/w12-005.jpg) · [W12 p.6](../media/aiaa5032/w12-006.jpg) · [W12 p.13](../media/aiaa5032/w12-013.jpg) · [W12 p.17](../media/aiaa5032/w12-017.jpg)
