# 语言模型的预测对象

两只杯子摆在同一张桌上。把指令里的“粉色”换成“蓝色”，要求变了一个词，机械臂却要走另一条路。先看选杯，再回到语言模型怎样预测下一个词元。

<a name="video-03-openvla"></a>

<!-- video 03-openvla -->
[▶ OpenVLA 按颜色取杯 · 00:04.5](../media/03-openvla.mp4)　[按时间点观察](https://enyandai.github.io/embodied-agents-guide/generative/language/#video-03-openvla)

**本章怎么读**　第 4 周先预测下一个词，再看 [OpenVLA 怎样预测动作](./vla.md)。第 5 周从[加噪与去噪](./diffusion.md)进入[整段轨迹的生成](./policy.md)。需要先看哪张论文图，见[第二章导读](./reading.md)。

## 先从一句话开始

![粉杯](../media/pink.png) ![蓝杯](../media/blue.png)

<a name="fig-2-1"></a>

**图 2.1**　[OpenVLA 项目](https://openvla.github.io/)中的两个取杯片段。两条指令都要求把杯子放到盘子上，左图指定粉色杯子，右图指定蓝色杯子。

人们常把机器生成的文字和图像统称为 AIGC。研究生成模型时，需要先明确样本的形式，以及生成时有哪些已知条件。对于语言模型，样本是一串词元，已有的上文是条件。对于[图 2.1](../generative/language.md#fig-2-1) 中的机器人，条件还包括图像，生成的则是控制机械臂的动作。

输入“请把水倒进”，模型可能接着写“杯子里”。为说明原理，暂把“杯”“子”“里”各当作一个**词元**（token）[16](../references.md#r16)[18](../references.md#r18)。实际的分词器也可能把“杯子”合为一个词元。记词元序列为 $w_1,\ldots,w_n$，$w_{<i}$ 表示位置 $i$ 之前的全部词元。条件概率的乘法法则给出

<a name="eq-2-1"></a>

$$
p(w_1,\ldots,w_n)=\prod_{i=1}^{n}p(w_i\mid w_{<i}). \tag{2.1}
$$

等式右侧的每一项都只预测一个位置。生成了“杯”以后，模型把它加入上文，再预测“子”。这种把已经产生的结果作为下一步条件的生成方式称为**自回归生成**[17](../references.md#r17)[20](../references.md#r20)。

## 从分数到概率

在每一个位置，语言模型为词表中的每个候选词元给出一个实数分数 $z_j$。为了把这些分数转换为概率，可以对各项取指数，再除以总和。这一运算称为 softmax[46](../references.md#r46)，

<a name="eq-2-2"></a>

$$
p_j=\frac{\exp(z_j)}{\sum_{\ell=1}^{m}\exp(z_\ell)} , \tag{2.2}
$$

其中 $m$ 为词表大小。指数函数保证分子为正，分母则使所有候选词元的概率之和恰好为 $1$。

## 例 2.1　两个候选词元

假定此刻只能在“杯”和“瓶”之间选一个，相应分数为 $2$ 和 $1$。由[式（2.2）](../generative/language.md#eq-2-2)，得到

<a name="eq-2-3"></a>

$$
p(\text{杯}\mid w_{<i})=\frac{e^2}{e^2+e}\approx0.731,\qquad  p(\text{瓶}\mid w_{<i})\approx0.269 . \tag{2.3}
$$

两项分数同时加上 $10$，所得概率并不改变，因为分子和分母中多出的因子 $e^{10}$ 恰好约去。

<a name="softmax"></a>

<!-- lab softmax -->
[互动算例 · 从词元分数到概率](https://enyandai.github.io/embodied-agents-guide/generative/language/#softmax)

## 训练样本提供的答案

在训练文本中，下一个词元已经给出。Radford 等人（2018）[19](../references.md#r19)训练 GPT 时，最大化真实词元的对数似然。若真实词元为“杯”，单个位置的损失为 $-\log p_\theta(\text{杯}\mid w_{<i})$。当预测概率从 $0.2$ 提高到 $0.8$，损失由约 $1.61$ 降到 $0.22$。生成时没有给定的后续文本，模型必须依据自己的输出继续。

## 本节自检

写出模型预测“杯”“子”“里”时各自可见的前文。再把取杯指令改成只指定方位，预测换位后目标是否相同。

需要时补读　[softmax 与交叉熵](../appendix/math.md)[46](../references.md#r46)。
