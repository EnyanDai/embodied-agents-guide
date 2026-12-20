# 注意力机制

“把蓝色的杯子放到盘子上。”画面里有两只杯子。如果只把指令里的“蓝色”换成“粉色”，模型该怎样从同一幅图里读出不同的信息？

![夹爪伸向左侧的粉杯](../media/pink.png) ![夹爪伸向右侧的蓝杯](../media/blue.png)

<a name="fig-3-1"></a>

**图 3.1**　OpenVLA 的两次取杯演示[(M. J. Kim et al., 2024)](../references.md#r24)。左图要求取粉杯，右图要求取蓝杯。

## 从两只杯子中读取信息

<a name="concept-3-1"></a>

**概念 3.1　注意力**　注意力让模型根据当前需要，给不同位置分配权重，再把这些位置提供的内容加权求和[(Vaswani et al., 2017)](../references.md#r22)。例如给照片配一句说明，描述杯子颜色时要看杯身，描述杯子放在哪里时则要看它和盘子的相对位置。CS231n 第 8 讲用翻译说明了类似的道理。下面把画面简化为两块区域，分别对应蓝杯和粉杯。

<a name="lecture-3-1"></a>

<a name="lecture-3-1-focus"></a>

<!-- study 3.1 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.1　什么是注意力机制](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_211-什么是注意力机制)　从新闻里查日期时，哪些词该占更大的权重？读本节末尾的例子。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[图像描述中的注意力 · 第 65–75 页](../media/aiaa5032/week-10.pdf#page=65)　[定位第 71 页](../media/aiaa5032/week-10.pdf#page=71)　对照图像区域和生成的词，观察预测下一个词时各区域的权重如何改变。

***视频***　[斯坦福 CME295 第 1 讲 · 词元之间如何建立直接联系 · 55:18–57:16](https://www.youtube.com/watch?v=114i2Kz-LZA&t=3318s)
<!-- /study -->

<a name="concept-3-2"></a>

**概念 3.2　查询（Q）**　模型把当前要找的信息表示成一个向量，称为查询。例如，把指令中“蓝色的杯子”的特征变换成查询，用它逐一比对两块图像区域。改问“盘子在哪里”，即便画面不动，查询也会改变。对照讲义中的 $Q=XW_Q$，把输入特征 $X$ 的各行分别乘以训练得到的矩阵 $W_Q$，就得到各个位置的查询。

<a name="lecture-3-2"></a>

<a name="lecture-3-2-focus"></a>

<!-- study 3.2 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.2　深入理解注意力机制](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_212-深入理解注意力机制)　读开头的字典例子，把查询从 apple 换成 fruit，看看为什么会同时匹配多个键。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[查询、键和值的逐步计算 · 第 88–95 页](../media/aiaa5032/week-10.pdf#page=88)　[定位第 88 页](../media/aiaa5032/week-10.pdf#page=88)　沿着代词 it 发出的连线，辨认当前位置的查询向量从哪里来。

***视频***　[斯坦福 CME295 第 1 讲 · 查询向量要找什么 · 1:00:07–1:00:45](https://www.youtube.com/watch?v=114i2Kz-LZA&t=3607s)
<!-- /study -->

<a name="concept-3-3"></a>

**概念 3.3　键（K）**　键是候选位置提供的向量，供查询与之匹配。用同一个查询分别与两只杯子的键计算匹配分数。若蓝杯的分数高于粉杯，蓝杯的权重也会较大。读讲义中的分数矩阵时，选定一行就固定了一个查询，沿这一行移动到不同的列，就能比较各个候选位置和它的匹配程度。

<a name="lecture-3-3"></a>

<a name="lecture-3-3-focus"></a>

<!-- study 3.3 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.2　深入理解注意力机制](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_212-深入理解注意力机制)　把苹果、香蕉、椅子的键向量按行排好，看看三个得分各对应谁。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[查询、键和值的逐步计算 · 第 88–95 页](../media/aiaa5032/week-10.pdf#page=88)　[定位第 92 页](../media/aiaa5032/week-10.pdf#page=92)　固定第一个词的查询，比较它和前两个位置的键分别怎样得到分数。

***视频***　[斯坦福 CME295 第 1 讲 · 查询怎样匹配各位置的键 · 1:00:45–1:01:00](https://www.youtube.com/watch?v=114i2Kz-LZA&t=3645s)
<!-- /study -->

<a name="concept-3-4"></a>

**概念 3.4　值（V）**　键负责匹配，值携带这个位置实际提供的内容。同一块图像区域的特征经过两种不同的变换，就能分别生成键和值。假设蓝杯和粉杯的权重分别为 0.8 和 0.2，输出就等于蓝杯的值向量乘 0.8，再加上粉杯的值向量乘 0.2。讲义用权重矩阵 $A$ 和值矩阵 $V$ 把这一步写成 $Y=AV$。结果仍是特征向量，还要经过后续计算才能变成夹爪动作。

<a name="lecture-3-4"></a>

<a name="lecture-3-4-focus"></a>

<!-- study 3.4 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.2　深入理解注意力机制](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_212-深入理解注意力机制)　用书中给定的三个权重，把三个值加权求和，检查结果为何是 8。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[查询、键和值的逐步计算 · 第 88–95 页](../media/aiaa5032/week-10.pdf#page=88)　[定位第 95 页](../media/aiaa5032/week-10.pdf#page=95)　沿最下面的加权和读一遍，区分决定权重的键和实际被汇总的值。

***视频***　[斯坦福 CME295 第 1 讲 · 对值向量加权求和 · 1:01:00–1:02:08](https://www.youtube.com/watch?v=114i2Kz-LZA&t=3660s)
<!-- /study -->

## 信息从哪里来，权重怎样算？

<a name="concept-3-5"></a>

**概念 3.5　自注意力**　如果查询、键和值都出自同一段序列，就构成自注意力[(Vaswani et al., 2017)](../references.md#r22)。读“拿起蓝杯，把它放到盘子上”时，“它”这个位置可以用自己的查询，读取前面“蓝杯”提供的内容，从而获得指代对象的信息。看第 8 讲 42:05 的示意图，同一个位置既可以提出查询，也可以为别的位置提供键和值。

<a name="lecture-3-5"></a>

<a name="lecture-3-5-focus"></a>

<!-- study 3.5 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.4　自注意力](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_214-自注意力)　找出三组投影各自使用的输入，解释为什么输入相同，查询、键和值仍可不同。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[自注意力与代词指代 · 第 81–87 页](../media/aiaa5032/week-10.pdf#page=81)　[定位第 82 页](../media/aiaa5032/week-10.pdf#page=82)　看同一句话里的代词如何与不同名词建立联系。

***视频***　[斯坦福 CME295 第 1 讲 · 同一序列如何生成查询、键和值 · 1:30:30–1:31:32](https://www.youtube.com/watch?v=114i2Kz-LZA&t=5430s)
<!-- /study -->

<a name="concept-3-6"></a>

**概念 3.6　缩放点积注意力**　用查询和键的点积衡量匹配程度时，向量维数越高，点积的波动往往越大，容易让权重过分集中。因此先把点积除以键向量维数的平方根。若键有 64 维，点积是 16，缩放后就是 2。这个数仍是分数。沿原论文式（1）[(Vaswani et al., 2017)](../references.md#r22)往下算，softmax 把同一行的分数变成总和为一的权重，最后才对值加权求和。

<a name="lecture-3-6"></a>

<a name="lecture-3-6-focus"></a>

<!-- study 3.6 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.2　深入理解注意力机制](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_212-深入理解注意力机制)　比较本节末尾的两个公式，找出缩放因子加在计算的哪一步。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[缩放点积注意力的矩阵形式 · 第 96–100 页](../media/aiaa5032/week-10.pdf#page=96)　[定位第 96 页](../media/aiaa5032/week-10.pdf#page=96)　按公式依次找出点积、缩放、按行归一化和对值的加权求和。

***视频***　[斯坦福 CME295 第 1 讲 · 为何要缩放查询与键的点积 · 1:35:00–1:35:37](https://www.youtube.com/watch?v=114i2Kz-LZA&t=5700s)
<!-- /study -->

<a name="concept-3-7"></a>

**概念 3.7　交叉注意力**　查询来自一段序列，键和值来自另一段序列，就构成交叉注意力。原版 Transformer 在翻译时，从译文一侧发出查询，读取原文编码器给出的键和值[(Vaswani et al., 2017)](../references.md#r22)。开头用语言查询图像的算例也采用这种安排。若先把图像特征和文字排成同一个序列，再在序列内部计算注意力，即使涉及两种信息，仍属于自注意力。

<a name="lecture-3-7"></a>

<a name="lecture-3-7-focus"></a>

<!-- study 3.7 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.2.6　Decoder](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_226-decoder)　在解码器第二个注意力层中，找出查询来自哪里，键和值又来自哪里。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[交叉注意力与编码、解码 · 第 110–116 页](../media/aiaa5032/week-10.pdf#page=110)　[定位第 110 页](../media/aiaa5032/week-10.pdf#page=110)　沿两条输入路径读图，查询来自解码器，键和值来自编码器输出。

***视频***　[斯坦福 CME295 第 1 讲 · 解码器如何读取编码器输出 · 1:38:10–1:38:45](https://www.youtube.com/watch?v=114i2Kz-LZA&t=5890s)
<!-- /study -->

下一步看 [Transformer](./transformer.md) 如何把多组注意力计算组织在同一层里。

<a name="slides"></a>

<!-- slides -->
[完整课件下载](../appendix/slides.md)
