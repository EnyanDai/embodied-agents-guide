# 自回归生成

“请把水倒进玻璃……”接下来写“杯”还是“瓶”？如果先接出“杯”，再接出“里”，连续生成这两个词元的概率怎么算？

## 从“玻璃”续写到“玻璃杯里”

<a name="concept-3-15"></a>

**概念 3.15　词元（Token）**　词元是语言模型处理文本的基本单位，每个词元在词表中都有一个整数编号。假设“玻璃杯”切成“玻璃”和“杯”，按这种切法生成它就要选两次编号。英文单词也可以拆成更小的片段，称为子词。空格有时会和后面的字母合成一个词元，CS336 第 1 讲从 [1:02:03](https://www.youtube.com/watch?v=SQ3fZ1sAqXI&t=3723s) 开始演示这个细节。

<a name="lecture-3-15"></a>

<a name="lecture-3-15-focus"></a>

<!-- study 3.15 -->
***讲义***　[《Happy-LLM》 第 1 章 §1.3.2　子词切分](https://datawhalechina.github.io/happy-llm/#/chapter1/第一章%20NLP基础概念?id=_132-子词切分)　观察例词 unhappiness 的三段切分，想想一个单词能对应几个词元。

***课件***　[AIAA5032 第 12 周 · 大语言模型与人工智能安全（全 121 页）](../media/aiaa5032/week-12.pdf)　[词元、序列概率与下一词元预测 · 第 5–8 页](../media/aiaa5032/week-12.pdf#page=5)　[定位第 5 页](../media/aiaa5032/week-12.pdf#page=5)　对照单词、子词和字符三种单位，再看第 7 页怎样在词表中表示一个词元。

***视频***　[斯坦福 CME295 第 1 讲 · 一句话可以切成哪些词元 · 17:53–19:16](https://www.youtube.com/watch?v=114i2Kz-LZA&t=1073s)
<!-- /study -->

<a name="concept-3-16"></a>

**概念 3.16　分词器（Tokenizer）**　分词器按规则把文本编码成整数序列，也能将编号解码成文本。以 CS336 讲义第 11 页的小词表为例，字节对编码按学到的顺序合并相邻片段[(斯坦福 CS336，第 5 讲)](../references.md#r128)。输入 `the cat ate`，得到六个词元 `the｜␠c｜a｜t｜␠at｜e`，竖线分隔词元，␠ 表示空格。查表依次得到 `9, 7, 1, 5, 10, 3`。用同一张表反查编号，再依次拼接片段，就还原了原文。

<!-- study 3.16 -->
***讲义***　[《Happy-LLM》 第 5 章 §5.2.4　Step 5: 使用训练好的 Tokenizer](https://datawhalechina.github.io/happy-llm/#/chapter5/第五章%20动手搭建大模型?id=step-5-使用训练好的-tokenizer)　跟着编码和解码测试，找出整数编号，再比较还原前后的空格。

***视频***　[斯坦福 CME295 第 1 讲 · 子词分词器与字节对编码 · 27:43–30:30](https://www.youtube.com/watch?v=114i2Kz-LZA&t=1663s)
<!-- /study -->

<a name="concept-3-17"></a>

**概念 3.17　下一词元预测**　给定已有的词元，语言模型估计词表中每个候选项接在后面的概率。读到“请把水倒进玻璃”时，模型用最后一个位置的输出为“杯”“瓶”等词元打分，再把分数转成概率。讲义第 56 页用带掩码的 Transformer 做这件事。得到概率分布之后，可以选概率最高的词元，也可以按这些概率随机抽取一个。

<a name="lecture-3-17"></a>

<a name="lecture-3-17-focus"></a>

<!-- study 3.17 -->
***讲义***　[《Happy-LLM》 第 3 章 §3.3.1　（2）预训练任务——CLM](https://datawhalechina.github.io/happy-llm/#/chapter3/第三章%20预训练语言模型?id=（2）预训练任务clm)　看“今天天气”的两步补全过程，分别写出每一步的输入和预测目标。

***课件***　[AIAA5032 第 12 周 · 大语言模型与人工智能安全（全 121 页）](../media/aiaa5032/week-12.pdf)　[自回归采样与停止条件 · 第 12–14 页](../media/aiaa5032/week-12.pdf#page=12)　[定位第 12 页](../media/aiaa5032/week-12.pdf#page=12)　读出已知前缀，观察模型如何给下一个词分配概率。

***视频***　[斯坦福 CME295 第 2 讲 · 从解码器输出到下一词元的预测 · 1:21:41–1:22:16](https://www.youtube.com/watch?v=GaIeu3npx04&t=4901s)
<!-- /study -->

<a name="concept-3-18"></a>

**概念 3.18　自回归生成**　模型每选出一个词元，就把它接到上文末尾，用更新后的序列预测下一个词元，如此反复，直到遇到结束词元或达到长度上限。例如抽到“瓶”以后，第二次预测用的是“请把水倒进玻璃瓶”。对照讲义的概率分解，试着把第一步选出的“瓶”换成“杯”，第二步预测所依据的条件发生了什么变化？

<a name="lecture-3-18"></a>

<a name="lecture-3-18-focus"></a>

<!-- study 3.18 -->
***讲义***　[《Happy-LLM》 第 5 章 §5.1.6　构建 LLaMA2 模型](https://datawhalechina.github.io/happy-llm/#/chapter5/第五章%20动手搭建大模型?id=_516-构建-llama2-模型)　在 generate 函数里找到采样和拼接两行，看看下一轮的输入多了什么。

***课件***　[AIAA5032 第 12 周 · 大语言模型与人工智能安全（全 121 页）](../media/aiaa5032/week-12.pdf)　[自回归采样与停止条件 · 第 12–14 页](../media/aiaa5032/week-12.pdf#page=12)　[定位第 14 页](../media/aiaa5032/week-12.pdf#page=14)　看刚抽到的词怎样回到下一轮输入，直到生成结束标记。

***视频***　[斯坦福 CME295 第 1 讲 · 把生成的词元接回输入 · 1:21:23–1:21:45](https://www.youtube.com/watch?v=114i2Kz-LZA&t=4883s)
<!-- /study -->

## 从分数到整段文字的概率

若想手算一次，可以先看 [AIAA5032 第 8 周的分类算例（PDF 第 68–71 页）](../media/aiaa5032/week-08.pdf#page=68)。第 68–69 页把三类分数换成概率，第 70–71 页用正确类别的概率计算损失。把「猫、车、蛙」换成词表中的候选词元，计算方法相同。

<a name="concept-3-19"></a>

**概念 3.19　softmax**　模型给出的分数可正可负。softmax 先对各项分数取指数，再除以这些指数值的总和，得到一组总和为一的概率。下方算例只保留“杯”和“瓶”。把两项分数同时加 3，分子和分母都会乘上 $e^3$，概率保持不变。若只给“杯”加分呢？回看[注意力](./attention.md)公式[(Vaswani et al., 2017)](../references.md#r22)，相同的运算也能为不同位置分配权重。

<!-- study 3.19 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.1.2　深入理解注意力机制](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_212-深入理解注意力机制)　用书中注意力权重的例子看归一化。语言生成时，归一化的对象换成了整个词表的分数。

***视频***　[斯坦福 CME295 第 2 讲 · 词表分数怎样变成下一词元的概率 · 1:28:19–1:29:25](https://www.youtube.com/watch?v=GaIeu3npx04&t=5299s)
<!-- /study -->

<a name="softmax"></a>

<!-- lab softmax -->
[互动算例 · 从词元分数到概率](https://enyandai.github.io/embodied-agents-guide/generative/language/#softmax)

<a name="concept-3-20"></a>

**概念 3.20　概率链式法则**　一段续写的概率可以逐步分解。每个词元都以前面已经出现的内容为条件，把各步的条件概率相乘，就得到整段续写的概率。假设在“请把水倒进玻璃”后接“杯”的概率为 0.7，接出“杯”以后再接“里”的概率为 0.6，那么连续接出这两个词元的概率就是 $0.7\times0.6=0.42$。第二步依赖第一步的选择，这种乘法并不要求两步相互独立。

<a name="lecture-3-20"></a>

<a name="lecture-3-20-focus"></a>

<!-- study 3.20 -->
***讲义***　[《Happy-LLM》 第 8 章 §8.1.1　从语言模型到强化学习策略](https://datawhalechina.github.io/happy-llm/#/chapter8/第八章%20大模型强化学习?id=_811-从语言模型到强化学习策略)　只读开头的乘积公式，写出三个词元的回答各步依赖哪些上文。

***课件***　[AIAA5032 第 12 周 · 大语言模型与人工智能安全（全 121 页）](../media/aiaa5032/week-12.pdf)　[词元、序列概率与下一词元预测 · 第 5–8 页](../media/aiaa5032/week-12.pdf#page=5)　[定位第 6 页](../media/aiaa5032/week-12.pdf#page=6)　顺着例句的三个乘数，逐一写出每一步已经知道的前缀。

***视频***　[斯坦福 CME295 第 3 讲 · 把序列概率拆成条件概率的乘积 · 11:48–12:44](https://www.youtube.com/watch?v=S3bCDcJhz4s&t=708s)
<!-- /study -->

<a name="concept-3-21"></a>

**概念 3.21　交叉熵损失**　训练时，原文给出了每个位置要预测的词元。若模型分给它的概率为 $p$，该位置的交叉熵损失就是 $-\log p$，概率越小，损失越大。假如原文是“玻璃杯里”，预测“里”时用的是原文中的“杯”。借助[因果掩码](./transformer.md)，各位置可以并行计算损失。对照 GPT 论文式（1）[(Radford et al., 2018)](../references.md#r19)，最大化真实词元的对数概率之和，等价于最小化这些损失之和。

<!-- study 3.21 -->
***讲义***　[《Happy-LLM》 第 2 章 §2.3.3　一个完整的 Transformer](https://datawhalechina.github.io/happy-llm/#/chapter2/第二章%20Transformer架构?id=_233-一个完整的-transformer)　读完整模型的 forward 方法，找到 F.cross_entropy。把每个位置的输出分数和该位置应当预测的词元一一对应。

***视频***　[斯坦福 CME295 第 3 讲 · 从对数似然推导交叉熵损失 · 12:44–14:51](https://www.youtube.com/watch?v=S3bCDcJhz4s&t=764s)
<!-- /study -->

预测下一个词元解释了模型怎样续写。它怎样学会在指令有歧义时先向人确认？接下来读[模型的预训练与后训练](./training.md)。

<a name="slides"></a>

<!-- slides -->
[完整课件下载](../appendix/slides.md)
