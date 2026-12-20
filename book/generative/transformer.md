# Transformer

“把杯子放进盒子”和“把盒子放进杯子”用词相同。模型怎样区分被移动的物体和放置它的容器？假设第一句可以切成“把”“杯子”“放进”“盒子”四个词元。读图时，先认准“放进”所在的第三个位置。

## 顺序与上下文

<a name="concept-3-8"></a>

**概念 3.8　Transformer**　Transformer 是一种以注意力为核心的神经网络架构。它把结构相似的模块逐层堆叠，每层用注意力在位置之间交换信息，再分别加工各位置的特征[(Vaswani et al., 2017)](../references.md#r22)。在原论文图 1 中，左边的编码器读入原文，右边的解码器逐步写出译文。对照 CS231n 第 8 讲末尾的结构图，看看第三列怎样读到第二列的“杯子”。中文讲解可看清华课程第 8 章。

<a name="lecture-3-8"></a>

<a name="lecture-3-8-focus"></a>

<!-- study 3.8 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.3.3　一个完整的 Transformer](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_233-一个完整的-transformer)　沿图 2.7 追踪两条输入路径，找出编码器的输出在哪里交给解码器。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[Transformer 的层结构与前馈网络 · 第 105–107 页](../media/aiaa5032/week-10.pdf#page=105)　[定位第 106 页](../media/aiaa5032/week-10.pdf#page=106)　从左侧编码器读到右侧解码器，辨认重复出现的注意力和前馈层。

***视频***　[斯坦福 CME295 第 1 讲 · Transformer 的整体结构与注意力机制 · 1:09:35–1:12:19](https://www.youtube.com/watch?v=114i2Kz-LZA&t=4175s)
<!-- /study -->

<a name="concept-3-9"></a>

**概念 3.9　位置编码**　要区分两条指令，模型除了要知道出现了哪些词，还得知道它们排列的顺序。位置编码把顺序信息引入网络。原版 Transformer 为每个位置构造一个向量，把它和该位置的词向量相加[(Vaswani et al., 2017)](../references.md#r22)。两句话里的“杯子”分别出现在第二和第四个位置，词向量相同，加上的位置向量却不同。后面的注意力就能利用这个差别。

<!-- study 3.9 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.3.2　位置编码](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_232-位置编码)　交换“我喜欢你”里的主语和宾语，想想如何让模型分辨两句话。

***视频***　[斯坦福 CME295 第 2 讲 · 如何让模型识别词元顺序 · 45:36–49:35](https://www.youtube.com/watch?v=GaIeu3npx04&t=2736s)

***论文***　[Vaswani et al., 2017 · §3.5](https://arxiv.org/pdf/1706.03762#page=6)　看位置向量怎样与词嵌入相加。
<!-- /study -->

<a name="concept-3-10"></a>

**概念 3.10　多头自注意力**　同一个位置可能需要同时参考好几种关系。多头自注意力让每个头各自生成查询、键和值，独立计算权重，再把各头的输出拼接起来做一次线性变换[(Vaswani et al., 2017)](../references.md#r22)。在完整指令中，“放进”既和被移动的杯子有关，也和容器有关。看第 8 讲 55:26 的并行结构，不同的头可以学到不同的关系，具体分工由训练形成。

<a name="lecture-3-10"></a>

<a name="lecture-3-10-focus"></a>

<!-- study 3.10 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.6　多头注意力](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_216-多头注意力)　先看各个头如何分别投影和拼接输出，再看图 2.4 中不同注意力头关注的词。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[多头注意力与输出拼接 · 第 101–104 页](../media/aiaa5032/week-10.pdf#page=101)　[定位第 101 页](../media/aiaa5032/week-10.pdf#page=101)　比较各个头使用的投影矩阵，再看第 103 页怎样拼接各头的结果。

***视频***　[斯坦福 CME295 第 1 讲 · 不同的注意力头学习不同的投影 · 1:24:32–1:25:41](https://www.youtube.com/watch?v=114i2Kz-LZA&t=5072s)
<!-- /study -->

<a name="concept-3-11"></a>

**概念 3.11　因果掩码**　如果要根据“把杯子放进”预测后面的词，就得限制这一列能读取的位置。因果掩码在计算注意力权重前，把未来位置的匹配分数设为负无穷，使相应权重为零[(Vaswani et al., 2017)](../references.md#r22)。看第 8 讲 50:52 的三角形掩码，即使训练时四个词元都已输入，第三个位置依然读不到第四个位置的“盒子”。

<a name="lecture-3-11"></a>

<a name="lecture-3-11-focus"></a>

<!-- study 3.11 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.5　掩码自注意力](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_215-掩码自注意力)　沿着例句逐行看掩码，判断预测 you 时模型能看到哪些词。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[自回归解码中的因果掩码 · 第 108–109 页](../media/aiaa5032/week-10.pdf#page=108)　[定位第 108 页](../media/aiaa5032/week-10.pdf#page=108)　逐行看解码器在预测当前词时能够读到哪些位置。

***视频***　[斯坦福 CME295 第 1 讲 · 如何限制每个词元的可见范围 · 1:37:53–1:38:10](https://www.youtube.com/watch?v=114i2Kz-LZA&t=5873s)
<!-- /study -->

## 沿着一列读完网络层

<a name="concept-3-12"></a>

**概念 3.12　前馈网络**　注意力把前文的信息带到“放进”这个位置，前馈网络接着对这个位置的特征做非线性变换[(Vaswani et al., 2017)](../references.md#r22)。在讲义第 88 页，每一列上方各有一个标着 MLP 的方框。这些方框共用一组参数，各自处理本列的输入。此时“杯子”的信息已经包含在本列的向量中，无须再向第二列读取一次。

<a name="lecture-3-12"></a>

<a name="lecture-3-12-focus"></a>

<!-- study 3.12 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.2.2　前馈神经网络](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_222-前馈神经网络)　沿着两次线性变换找出特征维数的变化，看看激活函数插在哪里。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[Transformer 的层结构与前馈网络 · 第 105–107 页](../media/aiaa5032/week-10.pdf#page=105)　[定位第 107 页](../media/aiaa5032/week-10.pdf#page=107)　比较非线性变换和旁边的残差通路，追踪一个位置的输入怎样变成输出。

***视频***　[斯坦福 CME295 第 1 讲 · 线性变换与非线性激活 · 1:17:38–1:18:02](https://www.youtube.com/watch?v=114i2Kz-LZA&t=4658s)
<!-- /study -->

<a name="concept-3-13"></a>

**概念 3.13　残差连接**　沿图中绕过注意力子层的那条线走，原来的输入会在加号处与子层的输出汇合。这条直接通路叫残差连接。记“放进”的输入向量为 $x$，子层算出的更新为 $F(x)$，相加得到 $x+F(x)$。如果更新很小，原有信息就大致保留下来。原论文图 1[(Vaswani et al., 2017)](../references.md#r22)中，前馈子层外也有同样的连接。要让两条路径上的向量能逐项相加，它们的维数必须相同。

<a name="lecture-3-13"></a>

<a name="lecture-3-13-focus"></a>

<!-- study 3.13 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.2.4　残差连接](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_224-残差连接)　在两行加法中分别圈出绕过注意力层和前馈网络的输入。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[残差连接与恒等通路 · 第 6 页](../media/aiaa5032/week-10.pdf#page=6)　先看相加的两条通路，再到第 107 页辨认前馈网络外的残差连接。

***视频***　[斯坦福 CME295 第 1 讲 · 让输入特征直接传到后层 · 1:22:21–1:23:08](https://www.youtube.com/watch?v=114i2Kz-LZA&t=4941s)
<!-- /study -->

<a name="concept-3-14"></a>

**概念 3.14　层归一化**　在原论文的结构中，每次残差相加之后都有一层归一化。它根据每个位置内部的特征均值和方差调整数值尺度，再用学到的参数逐维缩放和平移。计算“放进”这一列的均值时，只需取它自己的特征，不必把“盒子”算进去。回到第 8 讲 1:02:00 的结构图，找出哪一步跨列交换信息，哪几步只在一列内计算。

<!-- study 3.14 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.2.3　层归一化](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_223-层归一化)　对照批归一化，找出单个词元计算均值和方差时用到哪些数。

***视频***　[斯坦福 CME295 第 2 讲 · 层归一化与均方根归一化 · 1:19:41–1:21:09](https://www.youtube.com/watch?v=GaIeu3npx04&t=4781s)

***论文***　[Vaswani et al., 2017 · 图 1 与 §3.1](https://arxiv.org/pdf/1706.03762#page=3)　在图里找到 Add & Norm，再读正文怎样描述残差连接后的归一化。
<!-- /study -->

叠完这些层，怎样从“放进”这一列的输出[预测下一个词元](./language.md)？

<a name="slides"></a>

<!-- slides -->
[完整课件下载](../appendix/slides.md)
