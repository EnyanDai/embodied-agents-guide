# 注意力机制

同一张照片，写到“鸟”时需要辨认轮廓，写到“水面”时要看周围的景物。先观察模型写图注时关注的区域怎样变化，再用课件里的一句英文读懂查询、键和值。本章最后再看[机器人取杯](./vla.md#video-03-openvla)，当指令从粉杯换成蓝杯，图像中的哪些信息会影响动作？

## 一次读取由哪些量决定

<a name="concept-3-1"></a>

**概念 3.1　注意力**　**注意力**（Attention）是一种按当前需要分配权重、再汇总信息的机制。模型会给可用的输入位置分别打分，把分数转换成权重。常见的软注意力用这些权重对各位置的特征做加权求和。当前要生成的内容变化时，即使输入没变，汇总出的信息也可以不同[(Xu et al., 2015)](../references.md#r162)。

**案例　同一张照片，生成不同词时读哪里**　图像描述论文 Show, Attend and Tell 记录了模型写一句图注时的注意力。最左侧是原图，后面每列对应一个生成位置。先看上排较亮的区域，再看每列下面的英文。

![模型逐词描述一只掠过水面的鸟，上排为软注意力，下排为硬注意力](../media/studies/3.1.webp)

**图 3.1**　模型逐词描述一只掠过水面的鸟，上排为软注意力，下排为硬注意力。[Show, Attend and Tell，图 2](https://arxiv.org/pdf/1502.03044#page=2)

找到 bird 和 water 两列。前者在鸟身附近更亮，后者将权重移到周围水面。上排的亮区可以覆盖多个位置，下排每次只突出一个采样位置。热图展示了这次读取时的权重分配。要进一步弄懂权重从哪里来，下面换到现代 Transformer 的计算方式。

<a name="lecture-3-1"></a>

<a name="lecture-3-1-focus"></a>

<!-- study 3.1 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.1　什么是注意力机制](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_211-什么是注意力机制)　从新闻里查日期时，哪些词该占更大的权重？读本节末尾的例子。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[图像描述中的注意力 · 第 65–75 页](../media/aiaa5032/week-10.pdf#page=65)　[定位第 71 页](../media/aiaa5032/week-10.pdf#page=71)　对照图像区域和生成的词，观察预测下一个词时各区域的权重如何改变。

***视频***　[斯坦福 CME295 第 1 讲 · 词元之间如何建立直接联系 · 55:18–57:16](https://www.youtube.com/watch?v=114i2Kz-LZA&t=3318s)
<!-- /study -->

<!-- /concept -->

<a name="concept-3-2"></a>

**概念 3.2　查询（Q）**　**查询**（Query，Q）是从当前要更新的位置计算出的向量。它通过一组可学习的参数，把当前位置已有的表示转换成用于匹配的特征。同一个位置在不同层、不同注意力头中可以形成不同查询[(Vaswani et al., 2017)](../references.md#r22)。

**案例　代词 it 读回句子里的哪个词**　在 AIAA5032 的英文例句中，一只鸡因为太累没有过马路。模型更新 it 这个位置时，句子前面已有 chicken 和 road 两个名词。先在下排找到蓝框中的 it，再沿蓝线看上排[(戴恩炎，AIAA5032 第 10 周)](../references.md#r116)。

![位于 it 的查询读取同一句中其他位置提供的信息](../media/aiaa5032/week-10/088.webp)

**图 3.2**　位于 it 的查询读取同一句中其他位置提供的信息。[AIAA5032 第 10 周，第 88 页](../media/aiaa5032/week-10.pdf#page=88)

下排的 it 产生一个查询，图上较深的连线指向 chicken。这个位置在本次汇总中获得较大权重。查询只提供比较的一端，句子里包括 chicken、road 在内的每个位置还要提供另一端，才能计算匹配分数。

<a name="lecture-3-2"></a>

<a name="lecture-3-2-focus"></a>

<!-- study 3.2 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.2　深入理解注意力机制](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_212-深入理解注意力机制)　读开头的字典例子，把查询从 apple 换成 fruit，看看为什么会同时匹配多个键。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[查询、键和值的逐步计算 · 第 88–95 页](../media/aiaa5032/week-10.pdf#page=88)　[定位第 88 页](../media/aiaa5032/week-10.pdf#page=88)　沿着代词 it 发出的连线，辨认当前位置的查询向量从哪里来。

***视频***　[斯坦福 CME295 第 1 讲 · 查询向量要找什么 · 1:00:07–1:00:45](https://www.youtube.com/watch?v=114i2Kz-LZA&t=3607s)
<!-- /study -->

<!-- /concept -->

<a name="concept-3-3"></a>

**概念 3.3　键（K）**　**键**（Key，K）是候选位置用于和查询进行匹配的向量。对一个给定的查询，逐一比较它与各位置的键，就得到一排相关性分数。查询和键使用各自的投影参数，所以同一个词在发起读取和被其他位置读取时可以有不同表示[(Vaswani et al., 2017)](../references.md#r22)。

**案例　固定第一个位置，为什么会有两个分数**　课件用 I ate an apple 演示一次完整计算。这里只截取最先形成的两个分数。沿红线从左往右走，找出两个乘法节点分别使用了谁的键[(戴恩炎，AIAA5032 第 10 周)](../references.md#r116)。

![同一个查询分别和 I、ate 的键匹配，得到第一行的前两个分数](../media/studies/3.3.webp)

**图 3.3**　同一个查询分别和 I、ate 的键匹配，得到第一行的前两个分数。[AIAA5032 第 10 周，第 92 页局部](../media/aiaa5032/week-10.pdf#page=92)

第一个乘法节点的两端来自 I 自己的查询和键。第二个节点保留 I 的查询，把另一端换成 ate 的键。继续向右比较，就能得到这一行的其余分数。图中绿色的 V 还没参与计算，它要等权重确定以后才出场。

<a name="lecture-3-3"></a>

<a name="lecture-3-3-focus"></a>

<!-- study 3.3 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.2　深入理解注意力机制](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_212-深入理解注意力机制)　把苹果、香蕉、椅子的键向量按行排好，看看三个得分各对应谁。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[查询、键和值的逐步计算 · 第 88–95 页](../media/aiaa5032/week-10.pdf#page=88)　[定位第 92 页](../media/aiaa5032/week-10.pdf#page=92)　固定第一个词的查询，比较它和前两个位置的键分别怎样得到分数。

***视频***　[斯坦福 CME295 第 1 讲 · 查询怎样匹配各位置的键 · 1:00:45–1:01:00](https://www.youtube.com/watch?v=114i2Kz-LZA&t=3645s)
<!-- /study -->

<!-- /concept -->

<a name="concept-3-4"></a>

**概念 3.4　值（V）**　**值**（Value，V）是一个位置实际提供给加权汇总的内容向量。查询与键的分数经过归一化，决定每个位置占多大份量。值决定该位置传递哪些特征。把所有值按权重相加，就得到当前查询在这个注意力头中的输出[(Vaswani et al., 2017)](../references.md#r22)。

**案例　五个位置如何合成一个新表示**　沿用刚才的英文例句。课件在四个词后附加了一个序列结束标记。最上面一行是五个权重，底部的式子用这些权重组合五个值[(戴恩炎，AIAA5032 第 10 周)](../references.md#r116)。

![第一行权重与五个绿色值向量逐一配对](../media/studies/3.4.webp)

**图 3.4**　第一行权重与五个绿色值向量逐一配对。[AIAA5032 第 10 周，第 95 页局部](../media/aiaa5032/week-10.pdf#page=95)

从第二列 ate 往下看，绿色的 $v_2$ 与上面的第二个权重配成一项。五项相加后，输出仍属于第一个位置。若把某个位置的值换掉而保持分数不变，权重可以原样保留，得到的内容却已经改变。

<a name="lecture-3-4"></a>

<a name="lecture-3-4-focus"></a>

<!-- study 3.4 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.2　深入理解注意力机制](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_212-深入理解注意力机制)　用书中给定的三个权重，把三个值加权求和，检查结果为何是 8。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[查询、键和值的逐步计算 · 第 88–95 页](../media/aiaa5032/week-10.pdf#page=88)　[定位第 95 页](../media/aiaa5032/week-10.pdf#page=95)　沿最下面的加权和读一遍，区分决定权重的键和实际被汇总的值。

***视频***　[斯坦福 CME295 第 1 讲 · 对值向量加权求和 · 1:01:00–1:02:08](https://www.youtube.com/watch?v=114i2Kz-LZA&t=3660s)
<!-- /study -->

<!-- /concept -->

## 同一套计算可以连接哪些位置

<a name="concept-3-5"></a>

**概念 3.5　自注意力**　**自注意力**指查询、键和值来自同一列输入表示。每个位置都可以发出查询，再汇总这条序列中允许它读取的位置。一次计算即可连接相距很远的两个词。哪些连接被允许，由掩码等规则决定[(Vaswani et al., 2017)](../references.md#r22)。

**案例　making 和 more difficult 之间隔了多少词**　Transformer 论文展示了编码器第 5 层的一个例子。句子的核心短语是 making … more difficult，中间插入了一长段说明。图中只画出从 making 这个位置发出的注意力[(Vaswani et al., 2017)](../references.md#r22)。

![同一句话中，多个注意力头把 making 与远处的 more difficult 联系起来](../media/studies/3.5.webp)

**图 3.5**　同一句话中，多个注意力头把 making 与远处的 more difficult 联系起来。[Vaswani 等，图 3](https://arxiv.org/pdf/1706.03762#page=13)

先找到上排的 making，再顺着彩线向右下方看。多条线越过登记和投票相关的词，集中到 more 和 difficult 附近。不同颜色代表不同的头。这里能看到一次直接的信息连接，但仅凭这张图还不能断定模型生成判断时只依赖这几个词。

<a name="lecture-3-5"></a>

<a name="lecture-3-5-focus"></a>

<!-- study 3.5 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.4　自注意力](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_214-自注意力)　找出三组投影各自使用的输入，解释为什么输入相同，查询、键和值仍可不同。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[自注意力与代词指代 · 第 81–87 页](../media/aiaa5032/week-10.pdf#page=81)　[定位第 82 页](../media/aiaa5032/week-10.pdf#page=82)　看同一句话里的代词如何与不同名词建立联系。

***视频***　[斯坦福 CME295 第 1 讲 · 同一序列如何生成查询、键和值 · 1:30:30–1:31:32](https://www.youtube.com/watch?v=114i2Kz-LZA&t=5430s)
<!-- /study -->

<!-- /concept -->

<a name="concept-3-6"></a>

**概念 3.6　缩放点积注意力**　**缩放点积注意力**先计算查询与键的点积，再除以键维数的平方根，用 softmax 将每一行分数变成权重，最后对值加权求和。缩放的作用是避免维数增大时点积幅度过大，使权重过早集中在极少数位置[(Vaswani et al., 2017)](../references.md#r22)。

**案例　把刚才的五次匹配合并成一次矩阵计算**　在课件图里，左边用两行不同颜色表示两个查询。每个查询都与同一批键比较。先在淡蓝色的键矩阵里数行，再在注意力矩阵里数列[(戴恩炎，AIAA5032 第 10 周)](../references.md#r116)。

![每个查询对应权重矩阵的一行，每个候选位置对应一列](../media/aiaa5032/week-10/096.webp)

**图 3.6**　每个查询对应权重矩阵的一行，每个候选位置对应一列。[AIAA5032 第 10 周，第 96 页](../media/aiaa5032/week-10.pdf#page=96)

左侧两行查询各自生成一排分数。公式中的 $QK^\top$ 负责匹配，除以 $\sqrt{d_k}$ 调整幅度，softmax 在每一行内部归一化。最后乘绿色的 V，输出仍有两行。矩阵里每一行都在并行完成前面逐个位置演示的读取。

<a name="lecture-3-6"></a>

<a name="lecture-3-6-focus"></a>

<!-- study 3.6 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.2　深入理解注意力机制](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_212-深入理解注意力机制)　比较本节末尾的两个公式，找出缩放因子加在计算的哪一步。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[缩放点积注意力的矩阵形式 · 第 96–100 页](../media/aiaa5032/week-10.pdf#page=96)　[定位第 96 页](../media/aiaa5032/week-10.pdf#page=96)　按公式依次找出点积、缩放、按行归一化和对值的加权求和。

***视频***　[斯坦福 CME295 第 1 讲 · 为何要缩放查询与键的点积 · 1:35:00–1:35:37](https://www.youtube.com/watch?v=114i2Kz-LZA&t=5700s)
<!-- /study -->

<!-- /concept -->

<a name="concept-3-7"></a>

**概念 3.7　交叉注意力**　**交叉注意力**让查询来自一组表示，键和值来自另一组表示。在编码器–解码器翻译模型中，查询来自正在生成译文的解码器，键和值来自已读完整句的编码器。源句与译文长度不必相同，译文的一个位置也可以汇总多个源词[(戴恩炎，AIAA5032 第 10 周)](../references.md#r116)。

**案例　法语的一个冠词为何要看两个英语单词**　上图标出 Transformer 翻译模型的两路输入。下图来自更早的神经机器翻译研究，采用加性注意力，同样允许译文位置读取多个源词。横轴是英语原句，纵轴是法语译文[(Bahdanau et al., 2015)](../references.md#r147)。

![译文一侧发出查询，键和值由原句一侧提供](../media/aiaa5032/week-10/110.webp)

**图 3.7a**　译文一侧发出查询，键和值由原句一侧提供。[AIAA5032 第 10 周，第 110 页](../media/aiaa5032/week-10.pdf#page=110)

![英法翻译的对齐权重，亮度越高表示该位置权重越大](../media/studies/3.7b.webp)

**图 3.7b**　英法翻译的对齐权重，亮度越高表示该位置权重越大。[神经机器翻译，图 3d](https://arxiv.org/pdf/1409.0473#page=6)

在下图靠近底部的位置找到法语的 l’。英语 the 应该怎样翻译，要结合后面的 man 才能确定，因为法语 homme 在这里需要省音。沿 l’ 这一行横读，可以看到 the 和 man 两列都参与了这次对齐。词与词之间因此不必一一对应[(Bahdanau et al., 2015)](../references.md#r147)。

<a name="lecture-3-7"></a>

<a name="lecture-3-7-focus"></a>

<!-- study 3.7 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.2.6　Decoder](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_226-decoder)　在解码器第二个注意力层中，找出查询来自哪里，键和值又来自哪里。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[交叉注意力与编码、解码 · 第 110–116 页](../media/aiaa5032/week-10.pdf#page=110)　[定位第 110 页](../media/aiaa5032/week-10.pdf#page=110)　沿两条输入路径读图，查询来自解码器，键和值来自编码器输出。

***视频***　[斯坦福 CME295 第 1 讲 · 解码器如何读取编码器输出 · 1:38:10–1:38:45](https://www.youtube.com/watch?v=114i2Kz-LZA&t=5890s)
<!-- /study -->

<!-- /concept -->

生成译文时，模型可以读完整原句，却只能看见已经写出的译文。[Transformer](./transformer.md)将把这两种读取方式放回同一张结构图。

<a name="slides"></a>

<!-- slides -->
[完整课件下载](../appendix/slides.md)
