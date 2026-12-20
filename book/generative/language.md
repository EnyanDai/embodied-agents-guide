# 自回归生成

在翻译模型里，我们已经看到解码器每次往后写一个位置。这个位置究竟容纳一个字、一个词，还是一个更小的片段？先用实际分词器跟踪一段文字，再看模型怎样预测它、生成它，并从预测错误里学习。

## 先确定模型读写的单位

<a name="concept-3-15"></a>

**概念 3.15　词元（Token）**　**词元**（Token）是模型处理序列时使用的基本单位。它可以是一个字符、一个常见的词、一个子词片段，或由若干字节组成的单位。词表为每种词元分配一个整数编号，模型再查表取得相应的向量。编号本身的大小不表示词义相近程度[(戴恩炎，AIAA5032 第 12 周)](../references.md#r118)。

**案例　两个英文单词为什么用了五个编号**　SentencePiece 论文图 1 展示了一次真实的命令行编码和解码。原文是 Hello world.，研究者用自己训练的示例词表，先输出片段，再输出编号[(Kudo & Richardson, 2018)](../references.md#r150)。

![同一段文字依次写成子词片段、整数编号，再还原为原文](../media/studies/3.15.webp)

**图 3.15**　同一段文字依次写成子词片段、整数编号，再还原为原文。[SentencePiece，图 1](https://arxiv.org/pdf/1808.06226#page=2)

从上向下对齐两行输出。Hello 被切成带边界标记的 He、ll 和 o，分别对应 151、88、21。带边界的 world 对应 887，句点对应 6。两个单词加一个标点占了五个位置。换一份词表，片段和编号都可能改变。

<a name="lecture-3-15"></a>

<a name="lecture-3-15-focus"></a>

<!-- study 3.15 -->
***讲义***　[《Happy-LLM》 第 1 章 §1.3.2　子词切分](https://datawhalechina.github.io/happy-llm/#/chapter1/第一章%20NLP基础概念?id=_132-子词切分)　观察例词 unhappiness 的三段切分，想想一个单词能对应几个词元。

***课件***　[AIAA5032 第 12 周 · 大语言模型与人工智能安全（全 121 页）](../media/aiaa5032/week-12.pdf)　[词元、序列概率与下一词元预测 · 第 5–8 页](../media/aiaa5032/week-12.pdf#page=5)　[定位第 5 页](../media/aiaa5032/week-12.pdf#page=5)　对照单词、子词和字符三种单位，再看第 7 页怎样在词表中表示一个词元。

***视频***　[斯坦福 CME295 第 1 讲 · 一句话可以切成哪些词元 · 17:53–19:16](https://www.youtube.com/watch?v=114i2Kz-LZA&t=1073s)
<!-- /study -->

<!-- /concept -->

<a name="concept-3-16"></a>

**概念 3.16　分词器（Tokenizer）**　**分词器**（Tokenizer）是把原始文本转换为词元编号序列，并按相应规则将编号还原为文本的程序。以字节对编码（BPE）为例，训练时反复合并高频相邻符号，保存合并规则及顺序。使用时根据这套规则切分新文本[(Sennrich et al., 2016)](../references.md#r149)。

**案例　没收进词表的 lower 怎么表示**　BPE 论文用 low、lowest、newer 和 wider 等词构造了一个小词表。作者随后输入训练词表里没有的 lower。下图列出了学到的一部分合并顺序，圆点标记词尾。

![从相邻字母合并出 lo、low 和词尾片段 er](../media/studies/3.16.webp)

**图 3.16**　从相邻字母合并出 lo、low 和词尾片段 er。[BPE，图 1](https://arxiv.org/pdf/1508.07909#page=4)

沿着图中间两行，先把 l 和 o 合成 lo，再与 w 合成 low。另一条规则把 e 和带词尾记号的 r 合成 er。于是新词可以写成已有的两段 **low + er**。模型接下来只需对词表里的编号分配概率。

<!-- study 3.16 -->
***讲义***　[《Happy-LLM》 第 5 章 §5.2.4　Step 5: 使用训练好的 Tokenizer](https://datawhalechina.github.io/happy-llm/#/chapter5/第五章%20动手搭建大模型?id=step-5-使用训练好的-tokenizer)　跟着编码和解码测试，找出整数编号，再比较还原前后的空格。

***视频***　[斯坦福 CME295 第 1 讲 · 子词分词器与字节对编码 · 27:43–30:30](https://www.youtube.com/watch?v=114i2Kz-LZA&t=1663s)
<!-- /study -->

<!-- /concept -->

## 用前缀预测后续

<a name="concept-3-17"></a>

**概念 3.17　下一词元预测**　**下一词元预测**给定已有前缀，输出词表中每个候选词元出现在下一位置的概率。训练时原文给出了实际的下一词元。评测时可以检查模型给真实后续分了多少概率，也可以看它最偏好的候选是否命中[(Radford et al., 2018)](../references.md#r19)。

**案例　读完上文，怎样评价下一步的预测**　上图是 AIAA5032 的预测问题，先遮住最后一个位置，看看能从前缀得到什么信息。下图是 GPT-2 在多项任务上的实测结果，其中 LAMBADA 要求根据故事前文补出末词。一个末词可能跨越多个词元[(戴恩炎，AIAA5032 第 12 周)](../references.md#r118)[(Radford et al., 2019)](../references.md#r152)。

![给定 Four score and seven years，模型要预测下一位置的内容](../media/aiaa5032/week-12/008.webp)

**图 3.17a**　给定 Four score and seven years，模型要预测下一位置的内容。[AIAA5032 第 12 周，第 8 页](../media/aiaa5032/week-12.pdf#page=8)

![表格左侧两列分别列出 LAMBADA 上的困惑度与准确率](../media/studies/3.17b.webp)

**图 3.17b**　表格左侧两列分别列出 LAMBADA 上的困惑度与准确率。[GPT-2，表 3](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf#page=5)

上图的下一词是 ago。假设两次预测给它的概率分别为 0.4 和 0.9，两次都可能把它排在第一位。怎样衡量两次预测的差别？看下表的 LAMBADA 两列。**PPL** 是困惑度，由真实答案的平均负对数概率换算而来，越低越好。最小和最大模型分别是 35.13 和 8.63。**ACC** 只看最终选对的比例，两者分别是 45.99% 和 63.24%。

<a name="lecture-3-17"></a>

<a name="lecture-3-17-focus"></a>

<!-- study 3.17 -->
***讲义***　[《Happy-LLM》 第 3 章 §3.3.1　（2）预训练任务——CLM](https://datawhalechina.github.io/happy-llm/#/chapter3/第三章%20预训练语言模型?id=（2）预训练任务clm)　看“今天天气”的两步补全过程，分别写出每一步的输入和预测目标。

***课件***　[AIAA5032 第 12 周 · 大语言模型与人工智能安全（全 121 页）](../media/aiaa5032/week-12.pdf)　[自回归采样与停止条件 · 第 12–14 页](../media/aiaa5032/week-12.pdf#page=12)　[定位第 12 页](../media/aiaa5032/week-12.pdf#page=12)　读出已知前缀，观察模型如何给下一个词分配概率。

***视频***　[斯坦福 CME295 第 2 讲 · 从解码器输出到下一词元的预测 · 1:21:41–1:22:16](https://www.youtube.com/watch?v=GaIeu3npx04&t=4901s)
<!-- /study -->

<!-- /concept -->

<a name="concept-3-18"></a>

**概念 3.18　自回归生成**　**自回归生成**把已经生成的内容接回前缀，再预测下一个位置。每轮选出的词元都会影响后面的条件分布，直到出现结束标记或达到长度限制。选概率最大的词元、按概率采样，都是可以放进这个循环的选择规则[(Radford et al., 2019)](../references.md#r152)。

**案例　课件里的向下弯箭头代表什么**　AIAA5032 第 12 周把生成过程分成两幅图。先让网络读入已有前缀，再把抽到的一个词送入下一轮。沿图上的回接箭头追踪前缀怎样增长[(戴恩炎，AIAA5032 第 12 周)](../references.md#r118)[(戴恩炎，AIAA5032 第 12 周)](../references.md#r118)。

![从候选概率中选出一个词，回接到输入端](../media/aiaa5032/week-12/013.webp)

**图 3.18a**　从候选概率中选出一个词，回接到输入端。[AIAA5032 第 12 周，第 13 页](../media/aiaa5032/week-12.pdf#page=13)

![每增加一个位置，就用增长后的前缀再预测一次](../media/aiaa5032/week-12/014.webp)

**图 3.18b**　每增加一个位置，就用增长后的前缀再预测一次。[AIAA5032 第 12 周，第 14 页](../media/aiaa5032/week-12.pdf#page=14)

第一张图右边的一列 $y$ 是多个候选的概率，弯箭头带回去的只有选中的那一个。第二张图将同一操作展开了多次。假如第一轮选了另一个词，后面各步看到的前缀也随之改变。这也是同一个开头可以产生多种续写的原因。

<a name="lecture-3-18"></a>

<a name="lecture-3-18-focus"></a>

<!-- study 3.18 -->
***讲义***　[《Happy-LLM》 第 5 章 §5.1.6　构建 LLaMA2 模型](https://datawhalechina.github.io/happy-llm/#/chapter5/第五章%20动手搭建大模型?id=_516-构建-llama2-模型)　在 generate 函数里找到采样和拼接两行，看看下一轮的输入多了什么。

***课件***　[AIAA5032 第 12 周 · 大语言模型与人工智能安全（全 121 页）](../media/aiaa5032/week-12.pdf)　[自回归采样与停止条件 · 第 12–14 页](../media/aiaa5032/week-12.pdf#page=12)　[定位第 14 页](../media/aiaa5032/week-12.pdf#page=14)　看刚抽到的词怎样回到下一轮输入，直到生成结束标记。

***视频***　[斯坦福 CME295 第 1 讲 · 把生成的词元接回输入 · 1:21:23–1:21:45](https://www.youtube.com/watch?v=114i2Kz-LZA&t=4883s)
<!-- /study -->

<!-- /concept -->

## 从分数到训练损失

<a name="concept-3-19"></a>

**概念 3.19　softmax**　**softmax** 把一组任意实数分数转换成总和为 1 的概率。它先对每一项取指数，再除以所有指数之和。在语言模型输出端，参与比较的是各个词元的分数。在注意力里，参与比较的是各个可读位置的分数[(戴恩炎，AIAA5032 第 8 周)](../references.md#r114)。

**案例　分数 2 为什么对应约 66.5%**　为了看清归一化过程，先用第 8 周课件里只有三个候选的图像分类器。它给猫、汽车和青蛙打出 1、2、0 三个分数。语言模型对更大的词表也做同样的运算。

![三项分数取指数后，除以共同的分母 11.107](../media/aiaa5032/week-08/069.webp)

**图 3.19**　三项分数取指数后，除以共同的分母 11.107。[AIAA5032 第 8 周，第 69 页](../media/aiaa5032/week-08.pdf#page=69)

从汽车这一行向右读，2 先变成约 7.389，再除以 11.107 得到 **66.5%**。青蛙的原始分数为 0，取指数后仍为 1，所以它也有约 9% 的概率。若三项分数一起加上一个常数，分子和分母的共同倍数会约去。

<a name="lecture-3-19"></a>

<a name="lecture-3-19-focus"></a>

<!-- study 3.19 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.2　深入理解注意力机制](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_212-深入理解注意力机制)　用书中注意力权重的例子看归一化。语言生成时，归一化的对象换成了整个词表的分数。

***课件***　[AIAA5032 第 8 周 · 经典机器学习与多层感知机（全 72 页）](../media/aiaa5032/week-08.pdf)　[从分类分数到 softmax 和交叉熵 · 第 68–72 页](../media/aiaa5032/week-08.pdf#page=68)　[定位第 69 页](../media/aiaa5032/week-08.pdf#page=69)　从第 68 页的三个分数开始，按第 69 页把每一项变成概率。

***视频***　[斯坦福 CME295 第 2 讲 · 词表分数怎样变成下一词元的概率 · 1:28:19–1:29:25](https://www.youtube.com/watch?v=GaIeu3npx04&t=5299s)
<!-- /study -->

<!-- /concept -->

**教学算例　改变分数差**　下面只保留两个候选词元。先改变它们共同的偏移量，再只抬高其中一项，比较概率会在什么情况下改变。

<a name="softmax"></a>

<!-- lab softmax -->
[互动算例 · 从词元分数到概率](https://enyandai.github.io/embodied-agents-guide/generative/language/#softmax)

<a name="concept-3-20"></a>

**概念 3.20　概率链式法则**　**概率链式法则**把整个序列的联合概率写成一串条件概率的乘积。每一项描述在前面内容已经确定时，当前位置恰好出现这个词元的概率。这个等式不要求各位置相互独立[(戴恩炎，AIAA5032 第 12 周)](../references.md#r118)。

**案例　怎样给已经写好的 The cat sat 打分**　课件将三个英语单词分别当作一个词元。图中每个方格下面都有一个概率，先看竖线右边已经知道的部分，再看左边正在评价的词。

![三个位置的条件依次是空前缀、The、The cat](../media/aiaa5032/week-12/006.webp)

**图 3.20**　三个位置的条件依次是空前缀、The、The cat。[AIAA5032 第 12 周，第 6 页](../media/aiaa5032/week-12.pdf#page=6)

第一个因子评价 The，第二个在 The 后评价 cat，第三个在 The cat 后评价 sat。把三项相乘就得到这个前缀的联合概率。若还要求句子在此处结束，需要再乘上结束标记的条件概率。训练长序列时，通常改用对数，把许多小数的连乘转成求和。

<a name="lecture-3-20"></a>

<a name="lecture-3-20-focus"></a>

<!-- study 3.20 -->
***讲义***　[《Happy-LLM》 第 8 章 §8.1.1　从语言模型到强化学习策略](https://datawhalechina.github.io/happy-llm/#/chapter8/第八章%20大模型强化学习?id=_811-从语言模型到强化学习策略)　只读开头的乘积公式，写出三个词元的回答各步依赖哪些上文。

***课件***　[AIAA5032 第 12 周 · 大语言模型与人工智能安全（全 121 页）](../media/aiaa5032/week-12.pdf)　[词元、序列概率与下一词元预测 · 第 5–8 页](../media/aiaa5032/week-12.pdf#page=5)　[定位第 6 页](../media/aiaa5032/week-12.pdf#page=6)　顺着例句的三个乘数，逐一写出每一步已经知道的前缀。

***视频***　[斯坦福 CME295 第 3 讲 · 把序列概率拆成条件概率的乘积 · 11:48–12:44](https://www.youtube.com/watch?v=S3bCDcJhz4s&t=708s)
<!-- /study -->

<!-- /concept -->

<a name="concept-3-21"></a>

**概念 3.21　交叉熵损失**　**交叉熵损失**衡量预测分布与目标分布的差异。若每个位置的目标是一个确定的词元，该位置的损失就等于模型给这个词元的概率取负对数。对所有计入训练的位置取平均，便得到常用的语言模型训练损失[(戴恩炎，AIAA5032 第 8 周)](../references.md#r114)[(Radford et al., 2018)](../references.md#r19)。

**案例　概率已经算出来，哪一项决定这次损失**　回到前面的分类器。原图的正确标签是猫，模型却给汽车最高分。课件把另两项的原始分数固定，只提高猫的分数，画出损失的变化。

![左侧是三个类别的预测概率，右侧是正确类别得分提高时的损失](../media/aiaa5032/week-08/070.webp)

**图 3.21**　左侧是三个类别的预测概率，右侧是正确类别得分提高时的损失。[AIAA5032 第 8 周，第 70 页](../media/aiaa5032/week-08.pdf#page=70)

模型给猫的概率约为 0.2447，所以损失为 **−ln(0.2447) ≈ 1.408**。沿右图向右走，猫的分数上升，损失下降。换成句子里的一个位置，就去词表中找到原文实际出现的下一个词元，读取对应的概率。

<a name="lecture-3-21"></a>

<a name="lecture-3-21-focus"></a>

<!-- study 3.21 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.3.3　一个完整的 Transformer](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_233-一个完整的-transformer)　读完整模型的 forward 方法，找到 F.cross_entropy。把每个位置的输出分数和该位置应当预测的词元一一对应。

***课件***　[AIAA5032 第 8 周 · 经典机器学习与多层感知机（全 72 页）](../media/aiaa5032/week-08.pdf)　[从分类分数到 softmax 和交叉熵 · 第 68–72 页](../media/aiaa5032/week-08.pdf#page=68)　[定位第 70 页](../media/aiaa5032/week-08.pdf#page=70)　比较第 69–71 页。只改变猫的分数，正确类别的损失如何变化？

***视频***　[斯坦福 CME295 第 3 讲 · 从对数似然推导交叉熵损失 · 12:44–14:51](https://www.youtube.com/watch?v=S3bCDcJhz4s&t=764s)
<!-- /study -->

<!-- /concept -->

有了这套逐词打分的方法，模型就能从大量文本里学习。不过，能接着写一段话，还要经过怎样的训练才会按用户的要求回答？下一节讨论[预训练与后训练](./training.md)。

<a name="slides"></a>

<!-- slides -->
[完整课件下载](../appendix/slides.md)
