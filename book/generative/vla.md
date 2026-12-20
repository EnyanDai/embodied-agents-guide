# 从视觉语言模型到 OpenVLA

## 相机里的蓝杯在哪里？

<a name="concept-3-33"></a>

**概念 3.33　视觉语言模型（VLM）**　视觉语言模型联合处理图像和文本，使“蓝杯”这个词能和画面中相应的物体建立联系。CLIP 学习把相匹配的图像与文字表示拉近，可以据此比较一张图更符合哪条描述[(Radford et al., 2021)](../references.md#r131)。 LLaVA 则把视觉特征接入语言模型，能回答“蓝杯在粉杯的哪一边？”这样的提问[(Liu et al., 2023)](../references.md#r132)。 对照[两张取杯照片](./attention.md#fig-3-1)，回答“右边”仍然没有说明手腕要移动多少、夹爪何时闭合。

<a name="lecture-3-33"></a>

<a name="lecture-3-33-focus"></a>

<!-- study 3.33 -->
***讲义***　[《Happy-LLM》 扩展章 · 多模态模型　SmolVLM2的背景知识](https://github.com/datawhalechina/happy-llm/blob/main/Extra-Chapter/vlm-concatenation-finetune/README.md#smolvlm2的背景知识)　沿结构图追踪图像和文字两路输入，看它们在哪里合成一段序列。

***课件***　[AIAA5032 第 12 周 · 大语言模型与人工智能安全（全 121 页）](../media/aiaa5032/week-12.pdf)　[图文对齐、视觉投影与视觉对话 · 第 66–72 页](../media/aiaa5032/week-12.pdf#page=66)　[定位第 72 页](../media/aiaa5032/week-12.pdf#page=72)　先看视觉对话的问答，再回到第 69 页找图像和文字在哪里汇合。

***视频***　[斯坦福 CME295 第 9 讲 · 图像词元与交叉注意力两种接入方式 · 45:56–47:49](https://www.youtube.com/watch?v=gx4J9WvG1cY&t=2756s)
<!-- /study -->

要让机器人从理解画面走到实际操作，还得约定动作怎样表示。下面比较同一台机械臂听到不同颜色指令时的反应。

<a name="video-03-openvla"></a>

<!-- video 03-openvla -->
[▶ OpenVLA 按颜色取杯 · 00:04.5](../media/03-openvla.mp4)　[按时间点观察](https://enyandai.github.io/embodied-agents-guide/generative/vla/#video-03-openvla)

## 七个词元如何表示一步动作？

<a name="concept-3-34"></a>

**概念 3.34　视觉语言动作模型（VLA）**　视觉语言动作模型以相机画面和语言指令为条件，预测机器人应采取的动作。在取杯任务里，指令限定目标颜色，画面给出杯子相对夹爪的位置。OpenVLA 论文图 2 画的是把茄子放进碗里[(M. J. Kim et al., 2024)](../references.md#r24)。换成取蓝杯时，仍可以沿两条输入路径读到右侧的七维动作。北航课程第 2 章也介绍了这种模型。

<a name="lecture-3-34"></a>

<a name="lecture-3-34-focus"></a>

<!-- study 3.34 -->
***课件***　[AIAA5032 第 12 周 · 大语言模型与人工智能安全（全 121 页）](../media/aiaa5032/week-12.pdf)　[OpenVLA 的输入、动作输出与局限 · 第 79–82 页](../media/aiaa5032/week-12.pdf#page=79)　[定位第 79 页](../media/aiaa5032/week-12.pdf#page=79)　沿图像与指令两条输入路径读到机械臂，比较输出文字和输出动作的区别。

***论文***　[Kim et al., 2024 · 第 4 页图 2](https://arxiv.org/pdf/2406.09246#page=4)　从相机图像和指令两路读到输出端，找出三维平移、三维旋转和夹爪控制量。
<!-- /study -->

<a name="concept-3-35"></a>

**概念 3.35　动作离散化**　一次控制动作可以包含连续的位移和转角。为了用有限的词表表示它们，先把每个分量的取值范围分成若干区间。原版 OpenVLA 对每一维分别取训练数据的第 1 和第 99 百分位数作为边界，在两者之间等分出 256 档[(M. J. Kim et al., 2024)](../references.md#r24)。这样可以减小极端数值的影响，让常见的小幅移动仍能分得足够细。

<!-- study 3.35 -->
***论文***　[M. J. Kim et al., 2024 · 第 5 页](https://arxiv.org/pdf/2406.09246#page=5)　读动作离散化的取值范围与 256 档的划分，注意论文怎样处理极端值。
<!-- /study -->

<a name="concept-3-36"></a>

**概念 3.36　动作词元**　模型用一个词元表示一个动作分量落在哪一档，把示范动作写成能够逐个预测的序列。在原版 OpenVLA 中，三个平移分量、三个旋转分量和一个夹爪开合量共需七个词元。训练时沿用[下一词元预测](./language.md)，只在动作词元上计算交叉熵[(M. J. Kim et al., 2024)](../references.md#r24)。模型依次生成这七个词元，才描述完同一个控制时刻的动作。

<!-- study 3.36 -->
***论文***　[M. J. Kim et al., 2024 · 第 5 页](https://arxiv.org/pdf/2406.09246#page=5)　看离散编号如何对应到原有词表中的低频词元，再找出哪些位置参与训练损失。
<!-- /study -->

## 从相机画面到控制器

<a name="concept-3-37"></a>

**概念 3.37　视觉特征投影**　语言模型怎样读到蓝杯的位置？OpenVLA 用 DINOv2 和 SigLIP 分别提取图像特征，拼接后用投影网络把它们映射到语言模型的词向量空间[(M. J. Kim et al., 2024)](../references.md#r24)。这样，图像区域和指令词元都有了维度相同的向量，可以排成一个序列，让模型结合两者预测动作。对照 CS224R 第 17 讲，还可以看到在视觉语言模型上另接动作预测网络的做法。

<a name="lecture-3-37"></a>

<a name="lecture-3-37-focus"></a>

<!-- study 3.37 -->
***讲义***　[《Happy-LLM》 扩展章 · 多模态模型　第三处改动：构建和替换特征映射层](https://github.com/datawhalechina/happy-llm/blob/main/Extra-Chapter/vlm-concatenation-finetune/README.md#第三处改动构建和替换特征映射层)　对照视觉模型和语言模型的隐藏维数，解释更换语言模型后为何要改映射层。

***课件***　[AIAA5032 第 12 周 · 大语言模型与人工智能安全（全 121 页）](../media/aiaa5032/week-12.pdf)　[图文对齐、视觉投影与视觉对话 · 第 66–72 页](../media/aiaa5032/week-12.pdf#page=66)　[定位第 69 页](../media/aiaa5032/week-12.pdf#page=69)　找到视觉编码器和语言模型之间的投影矩阵 W，再比较两个训练阶段更新了哪些参数。
<!-- /study -->

<a name="concept-3-38"></a>

**概念 3.38　动作解码**　控制器需要具体数值。解码时，先从动作词元找回区间编号，再按对应分量的取值范围换算成控制量。假设某一档表示向右移动 2 到 4 毫米，约定以中点代表这一档，那么 2.5 和 3.5 毫米的示范都会解码成 3 毫米。回看论文图 2 右上角的解码器[(M. J. Kim et al., 2024)](../references.md#r24)，区间划得多细，会直接影响它能分辨多小的动作差别。

<a name="lecture-3-38"></a>

<a name="lecture-3-38-focus"></a>

<!-- study 3.38 -->
***课件***　[AIAA5032 第 12 周 · 大语言模型与人工智能安全（全 121 页）](../media/aiaa5032/week-12.pdf)　[OpenVLA 的输入、动作输出与局限 · 第 79–82 页](../media/aiaa5032/week-12.pdf#page=79)　[定位第 79 页](../media/aiaa5032/week-12.pdf#page=79)　先找右上角动作解码器的输入和输出，再到下方源码看区间编号如何变成数值。

***代码***　[OpenVLA · action_tokenizer.py 第 49–68 行](https://github.com/openvla/openvla/blob/c8f03f48af692657d3060c19588038c7220e9af9/prismatic/vla/action_tokenizer.py#L49-L68)　看函数末尾三行，词元编号如何还原成区间索引，再取对应的中心值。
<!-- /study -->

<a name="slides"></a>

<!-- slides -->
[完整课件下载](../appendix/slides.md)
