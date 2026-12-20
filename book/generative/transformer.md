# Transformer

把英语译成德语时，原文已经完整地摆在模型面前，译文却要一个词一个词地写。两边都用注意力，为什么一边可以自由回看整句话，另一边需要严格区分先后？

## 信息能从哪里传到哪里？

<a name="concept-3-8"></a>

**概念 3.8　Transformer**　**Transformer** 是一类用注意力机制组织序列信息的神经网络。每一层先让不同位置交换信息，再用前馈网络分别加工各位置的表示。残差连接和归一化帮助许多层叠在一起训练。不同的 Transformer 会按任务需要，规定哪些位置之间允许交换信息[(Vaswani et al., 2017)](../references.md#r22)。

**案例　从机器翻译读懂两座网络**　原论文的模型用于机器翻译。左边的编码器接收完整原句，右边的解码器接收向后错开一位的译文。两边各有一组重复六次的模块[(Vaswani et al., 2017)](../references.md#r22)。

![原始 Transformer 的编码器、解码器和输出层](../media/studies/3.8.webp)

**图 3.8**　原始 Transformer 的编码器、解码器和输出层。[Vaswani 等，图 1](https://arxiv.org/pdf/1706.03762#page=3)

从右下角往上看。第一个注意力模块只读取已经给出的译文，第二个还接收来自左侧编码器的两根箭头，用来查阅原句。最上方把结果转成下一个词元的概率。GPT 类模型把提示和续写放进同一条序列，通常只保留带因果约束的解码器堆栈[(Radford et al., 2018)](../references.md#r19)。两类模型都需要知道每个词元排在什么位置。

<a name="lecture-3-8"></a>

<a name="lecture-3-8-focus"></a>

<!-- study 3.8 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.3.3　一个完整的 Transformer](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_233-一个完整的-transformer)　沿图 2.7 追踪两条输入路径，找出编码器的输出在哪里交给解码器。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[Transformer 的层结构与前馈网络 · 第 105–107 页](../media/aiaa5032/week-10.pdf#page=105)　[定位第 106 页](../media/aiaa5032/week-10.pdf#page=106)　从左侧编码器读到右侧解码器，辨认重复出现的注意力和前馈层。

***视频***　[斯坦福 CME295 第 1 讲 · Transformer 的整体结构与注意力机制 · 1:09:35–1:12:19](https://www.youtube.com/watch?v=114i2Kz-LZA&t=4175s)
<!-- /study -->

<!-- /concept -->

<a name="concept-3-9"></a>

**概念 3.9　位置编码**　**位置编码**把顺序或距离的信息交给网络。如果完全不提供位置信息，也没有掩码等顺序线索，普通自注意力无法仅凭词的内容分辨前后关系。原始 Transformer 把表示位置的向量加到词嵌入上。后来的旋转位置编码（RoPE）则让位置信息直接参与查询与键的匹配[(Vaswani et al., 2017)](../references.md#r22)[(Su et al., 2021)](../references.md#r158)。

**案例　把距离写进旋转角度**　RoFormer 论文把查询和键的坐标两两配对，把每一对看成平面上的向量。向量旋转的角度取决于它在句中的位置[(Su et al., 2021)](../references.md#r158)。

![上方画出一对坐标的旋转，下方展示多对坐标的并行计算](../media/studies/3.9.webp)

**图 3.9**　上方画出一对坐标的旋转，下方展示多对坐标的并行计算。[RoFormer，图 1](https://arxiv.org/pdf/2104.09864#page=5)

先只看上半幅。两个向量如果一起多转相同的角度，它们之间的夹角不变，点积也不变。因此，两端位置对这组点积的影响可以通过相对距离表达。下半幅里不同坐标对的旋转频率不同，同一段距离就有了多种尺度的表示。

<!-- study 3.9 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.3.2　位置编码](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_232-位置编码)　交换“我喜欢你”里的主语和宾语，想想如何让模型分辨两句话。

***视频***　[斯坦福 CME295 第 2 讲 · 如何让模型识别词元顺序 · 45:36–49:35](https://www.youtube.com/watch?v=GaIeu3npx04&t=2736s)

***论文***　[Vaswani et al., 2017 · §3.5](https://arxiv.org/pdf/1706.03762#page=6)　看位置向量怎样与词嵌入相加。
<!-- /study -->

<!-- /concept -->

<a name="concept-3-10"></a>

**概念 3.10　多头自注意力**　**多头自注意力**让同一组输入经过多套独立的投影，得到多组查询、键和值。每一组各算一份注意力分布和加权结果，再把各组结果拼接并投影回模型需要的维度。这样一个位置能同时从几种不同的关系中获取信息[(Vaswani et al., 2017)](../references.md#r22)。

**案例　代词 its 指向哪一个词**　原论文用一句关于法律的英文展示第五层的注意力。句中先出现 *The Law*，接着谈 *its application*，即“这部法律的实施”。研究者单独取出位置 *its*，比较第 5 个头和第 6 个头[(Vaswani et al., 2017)](../references.md#r22)。

![上半图展示一个头的全部连线，下半图只保留两个头从 its 发出的连线](../media/studies/3.10.webp)

**图 3.10**　上半图展示一个头的全部连线，下半图只保留两个头从 its 发出的连线。[Vaswani 等，图 4](https://arxiv.org/pdf/1706.03762#page=14)

只读下半图。从上排的 *its* 沿两种颜色的线往下找，落点集中在 *The* 和 *Law* 一带。两个头可以侧重不同位置，共同把前文的信息带过来。这是一句话中的注意力分布，尚不足以断定这些头在所有句子中都专门负责代词指代。

<a name="lecture-3-10"></a>

<a name="lecture-3-10-focus"></a>

<!-- study 3.10 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.6　多头注意力](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_216-多头注意力)　先看各个头如何分别投影和拼接输出，再看图 2.4 中不同注意力头关注的词。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[多头注意力与输出拼接 · 第 101–104 页](../media/aiaa5032/week-10.pdf#page=101)　[定位第 101 页](../media/aiaa5032/week-10.pdf#page=101)　比较各个头使用的投影矩阵，再看第 103 页怎样拼接各头的结果。

***视频***　[斯坦福 CME295 第 1 讲 · 不同的注意力头学习不同的投影 · 1:24:32–1:25:41](https://www.youtube.com/watch?v=114i2Kz-LZA&t=5072s)
<!-- /study -->

<!-- /concept -->

<a name="concept-3-11"></a>

**概念 3.11　因果掩码**　**因果掩码**规定预测下一个词元时，每个位置只能访问自己和前面的位置。训练时可以把整段文本并行送入网络，在计算注意力权重前屏蔽未来位置，防止答案提前进入预测。由此，训练中的每个位置与实际生成时拥有相同的可见范围[(Vaswani et al., 2017)](../references.md#r22)。

**案例　译文都在训练数据里，模型能看到几个词**　图中把德语目标句按输入前缀展开。每行向右多开放一个位置，蓝色是已知的前缀，灰色是目前不可见的部分[(戴恩炎，AIAA5032 第 10 周)](../references.md#r116)。

![德语句子的逐位置可见范围](../media/aiaa5032/week-10/108.webp)

**图 3.11**　德语句子的逐位置可见范围。[AIAA5032 第 10 周，掩码注意力](../media/aiaa5032/week-10.pdf#page=108)

读到 *Ich habe* 这一行，模型可以用开头标记、*Ich* 和 *habe* 来预测 *einen*。再往下一行，*einen* 才会成为已知输入。这个三角形限制作用在译文的自注意力上。原句已经给定，解码器仍可以通过交叉注意力查阅完整原句。

<a name="lecture-3-11"></a>

<a name="lecture-3-11-focus"></a>

<!-- study 3.11 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.5　掩码自注意力](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_215-掩码自注意力)　沿着例句逐行看掩码，判断预测 you 时模型能看到哪些词。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[自回归解码中的因果掩码 · 第 108–109 页](../media/aiaa5032/week-10.pdf#page=108)　[定位第 108 页](../media/aiaa5032/week-10.pdf#page=108)　逐行看解码器在预测当前词时能够读到哪些位置。

***视频***　[斯坦福 CME295 第 1 讲 · 如何限制每个词元的可见范围 · 1:37:53–1:38:10](https://www.youtube.com/watch?v=114i2Kz-LZA&t=5873s)
<!-- /study -->

<!-- /concept -->

## 信息汇合后，每一层做什么？

<a name="concept-3-12"></a>

**概念 3.12　前馈网络**　**前馈网络**（FFN）在每个位置上独立地做非线性变换。同一层的所有位置共享一组参数。经典做法是先把特征投影到更高维，经过非线性激活，再投影回来。注意力已经把上下文汇入该位置，所以前馈层即使只处理一个位置，也能响应一段上下文中的模式[(Vaswani et al., 2017)](../references.md#r22)。

**案例　哪些文本能激活同一个单元**　Geva 等人从语言模型中挑出若干前馈层单元，找出能让这些单元产生较强响应的文本前缀，再由人归纳共同点[(Geva et al., 2021)](../references.md#r153)。

![各组右侧列出高响应文本，左侧是研究者归纳出的共同模式](../media/studies/3.12.webp)

**图 3.12**　各组右侧列出高响应文本，左侧是研究者归纳出的共同模式。[前馈层分析，表 1](https://arxiv.org/pdf/2012.14913#page=3)

第一组句子内容各异，结尾却都出现 *substitutes*。第二组涉及军事基地，结尾既有 *base* 也有 *bases*。可以看到，有些响应和具体词形相关，有些也与语义环境有关。表中标签来自事后分析，模型训练前没有给单元指定这些分工。

<a name="lecture-3-12"></a>

<a name="lecture-3-12-focus"></a>

<!-- study 3.12 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.2.2　前馈神经网络](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_222-前馈神经网络)　沿着两次线性变换找出特征维数的变化，看看激活函数插在哪里。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[Transformer 的层结构与前馈网络 · 第 105–107 页](../media/aiaa5032/week-10.pdf#page=105)　[定位第 107 页](../media/aiaa5032/week-10.pdf#page=107)　比较非线性变换和旁边的残差通路，追踪一个位置的输入怎样变成输出。

***视频***　[斯坦福 CME295 第 1 讲 · 线性变换与非线性激活 · 1:17:38–1:18:02](https://www.youtube.com/watch?v=114i2Kz-LZA&t=4658s)
<!-- /study -->

<!-- /concept -->

<a name="concept-3-13"></a>

**概念 3.13　残差连接**　**残差连接**把一个模块的输入直接加到该模块的输出上。若输入是 $x$，分支计算的变化量是 $F(x)$，合并后得到 $x+F(x)$。只要两路表示的维度一致，就能逐项相加。保留这条直接通路，有助于信号和梯度穿过深层网络[(戴恩炎，AIAA5032 第 10 周)](../references.md#r116)。

**案例　沿着绕过模块的那条线读图**　在 AIAA5032 的残差块里，下方输入分成两路。一条经过带参数的网络，另一条保留原来的表示。Transformer 也在注意力与前馈子层外使用这种连接[(Vaswani et al., 2017)](../references.md#r22)。

![直通路径与可学习的分支在加号处汇合](../media/aiaa5032/week-10/006.webp)

**图 3.13**　直通路径与可学习的分支在加号处汇合。[AIAA5032 第 10 周，残差学习](../media/aiaa5032/week-10.pdf#page=6)

假如左侧分支在某个输入上的输出恰好为零，加号处仍能得到原来的 $x$。这解释了为什么可以把分支理解成对原表示的一次修改。回看本节第一张图，沿着标有 **Add & Norm** 的位置找出这些加法，接下来还要区分归一化发生在哪里。

<a name="lecture-3-13"></a>

<a name="lecture-3-13-focus"></a>

<!-- study 3.13 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.2.4　残差连接](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_224-残差连接)　在两行加法中分别圈出绕过注意力层和前馈网络的输入。

***课件***　[AIAA5032 第 10 周 · 注意力与 Transformer（全 120 页）](../media/aiaa5032/week-10.pdf)　[残差连接与恒等通路 · 第 6 页](../media/aiaa5032/week-10.pdf#page=6)　先看相加的两条通路，再到第 107 页辨认前馈网络外的残差连接。

***视频***　[斯坦福 CME295 第 1 讲 · 让输入特征直接传到后层 · 1:22:21–1:23:08](https://www.youtube.com/watch?v=114i2Kz-LZA&t=4941s)
<!-- /study -->

<!-- /concept -->

<a name="concept-3-14"></a>

**概念 3.14　层归一化**　**层归一化**（LayerNorm）对单个词元内部的各项特征计算均值和方差，调整它们的数值尺度，再施加可学习的逐维缩放与平移。这个统计过程不混合不同句子，也不跨词元求平均。它放在残差相加之前还是之后，会改变信息经过模块的路径[(Xiong et al., 2020)](../references.md#r154)。

**案例　同一个归一化模块放在哪里**　Xiong 等人把两种 Transformer 块并排画出。沿着残差线从下往上，先找到两路相加的位置，再找 Layer Norm 所处的分支[(Xiong et al., 2020)](../references.md#r154)。

![左侧是相加后归一化的 Post-LN，右侧是子层计算前归一化的 Pre-LN](../media/studies/3.14.webp)

**图 3.14**　左侧是相加后归一化的 Post-LN，右侧是子层计算前归一化的 Pre-LN。[归一化位置，图 1](https://arxiv.org/pdf/2002.04745#page=2)

左图中，两条路径汇合后都要经过归一化，原始 Transformer 采用这种次序。右图中，归一化位于需要计算更新量的分支内，直通路径可以绕开它。读架构图时，顺着这条线就能分清两种设计。

<!-- study 3.14 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.2.3　层归一化](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_223-层归一化)　对照批归一化，找出单个词元计算均值和方差时用到哪些数。

***视频***　[斯坦福 CME295 第 2 讲 · 层归一化与均方根归一化 · 1:19:41–1:21:09](https://www.youtube.com/watch?v=GaIeu3npx04&t=4781s)

***论文***　[Vaswani et al., 2017 · 图 1 与 §3.1](https://arxiv.org/pdf/1706.03762#page=3)　在图里找到 Add & Norm，再读正文怎样描述残差连接后的归一化。
<!-- /study -->

<!-- /concept -->

这些模块输出的是向量。模型怎样把一段文字变成输入向量，又怎样从向量中选出下一个词元？下一节看[分词与自回归生成](./language.md)。

<a name="slides"></a>

<!-- slides -->
[完整课件下载](../appendix/slides.md)
