# 组相对策略优化（GRPO）

在[自回归生成](../generative/language.md)中，语言模型每选一个词元，就做了一次决策。假设让它回答同一道题四次。如果四个回答全都得满分，模型还能从中分辨哪一个更好吗？

## 同一道题，多个回答

<a name="concept-2-61"></a>

**概念 2.61　组相对策略优化（GRPO）**　组相对策略优化让同一提示下的多个回答彼此比较，用组内得分估计优势，省去单独训练价值网络的步骤[(Shao et al., 2024)](../references.md#r100)。回想抓瓶时，我们用同一处境下的平均回报衡量侧抓表现。现在问题固定，可以直接采样几份回答，用它们的平均分作基线。对照 DeepSeekMath 图 4 和课程录像，看看 [PPO](./ppo.md) 中评论家的哪项工作由这组回答承担。

<a name="lecture-2-61"></a>

<a name="lecture-2-61-focus"></a>

<!-- study 2.61 -->
***讲义***　[《Happy-LLM》 第 8 章 §8.1.2　从 PPO 到 GRPO](https://datawhalechina.github.io/happy-llm/#/chapter8/第八章%20大模型强化学习?id=_812-从-ppo-到-grpo)　对照 PPO 训练的价值模型与 GRPO 使用的组内基线，找出省掉的模型和增加的采样。

***课件***　[AIAA5032 第 6 周 · 强化学习（全 161 页）](../media/aiaa5032/week-06.pdf)　[GRPO 的组内比较、结果奖励与策略更新 · 第 155–159 页](../media/aiaa5032/week-06.pdf#page=155)　[定位第 155 页](../media/aiaa5032/week-06.pdf#page=155)　看同一道题的多份答案如何替代单独训练的价值基线。

***视频***　[斯坦福 CME295 第 4 讲 · GRPO 为什么可以省去价值网络 · 1:07:42–1:08:23](https://www.youtube.com/watch?v=3Vaj0Oka_t4&t=4062s)
<!-- /study -->

<a name="concept-2-62"></a>

**概念 2.62　组内采样**　组内采样用同一版策略对同一条提示独立生成多份回答，让它们面对相同的题目和评分规则[(Shao et al., 2024)](../references.md#r100)。课件用一道加法题举例。问模型 2 加 3 等于多少，四次回答分别是“5”、“答案是 5”、“4”和“6”。若只看最终数值，前两个回答虽然措辞不同，都应得一分。换一道更难的题时要另起一组，否则题目难度也会影响这个比较基准。

<a name="lecture-2-62"></a>

<a name="lecture-2-62-focus"></a>

<!-- study 2.62 -->
***讲义***　[《Happy-LLM》 第 8 章 §8.1.2　从 PPO 到 GRPO](https://datawhalechina.github.io/happy-llm/#/chapter8/第八章%20大模型强化学习?id=_812-从-ppo-到-grpo)　看同一个问题下的四份回答，想想为什么不能把另一个问题的回答也混进这一组。

***课件***　[AIAA5032 第 6 周 · 强化学习（全 161 页）](../media/aiaa5032/week-06.pdf)　[GRPO 的组内比较、结果奖励与策略更新 · 第 155–159 页](../media/aiaa5032/week-06.pdf#page=155)　[定位第 156 页](../media/aiaa5032/week-06.pdf#page=156)　固定一道题，逐一检查四份答案及其得分。

***视频***　[斯坦福 CME295 第 4 讲 · 同一提示下采样多个回答 · 1:08:23–1:08:46](https://www.youtube.com/watch?v=3Vaj0Oka_t4&t=4103s)
<!-- /study -->

<a name="concept-2-63"></a>

**概念 2.63　相对优势**　相对优势衡量一个回答的得分比同组平均分高出或低于多少。原论文在按结果评分时，使用组内标准差作为比较单位[(Shao et al., 2024)](../references.md#r100)。四个回答若两对两错，平均分是 0.5。答对的比平均高半分，答错的低半分，训练时，这个正负信号为回答中的词元分配权重，再像 PPO 那样逐词元计算概率比和截断目标。由此，同一题的比较结果就能影响下一轮生成。

<a name="lecture-2-63"></a>

<a name="lecture-2-63-focus"></a>

<!-- study 2.63 -->
***讲义***　[《Happy-LLM》 第 8 章 §8.1.2　从 PPO 到 GRPO](https://datawhalechina.github.io/happy-llm/#/chapter8/第八章%20大模型强化学习?id=_812-从-ppo-到-grpo)　从四个奖励算出组内均值，判断哪些回答的相对优势为正。

***课件***　[AIAA5032 第 6 周 · 强化学习（全 161 页）](../media/aiaa5032/week-06.pdf)　[GRPO 的组内比较、结果奖励与策略更新 · 第 155–159 页](../media/aiaa5032/week-06.pdf#page=155)　[定位第 157 页](../media/aiaa5032/week-06.pdf#page=157)　与同组平均分比较，判断每份答案的优势是正、负还是零。

***视频***　[斯坦福 CME295 第 4 讲 · 把每个回答的得分与组内平均水平比较 · 1:08:46–1:09:15](https://www.youtube.com/watch?v=3Vaj0Oka_t4&t=4126s)
<!-- /study -->

<a name="concept-2-64"></a>

**概念 2.64　KL 散度惩罚**　KL 散度衡量两个概率分布之间的差异。原论文在目标中加入惩罚项，约束当前策略在相同上文下给出的词元分布偏离参考策略的程度[(Shao et al., 2024)](../references.md#r100)。例如模型更常答对了，却也把结束回答的概率压得很低。即使评分规则只检查最后的数字，输出分布的变化仍可能带来额外代价。组内比较评价回答的好坏，KL 惩罚则衡量策略相对参考模型的变化。

<!-- study 2.64 -->
***视频***　[斯坦福 CME295 第 4 讲 · KL 惩罚怎样约束策略偏移 · 57:45–59:48](https://www.youtube.com/watch?v=3Vaj0Oka_t4&t=3465s)

***论文***　[Shao et al., 2024 · 第 13–14 页](https://arxiv.org/pdf/2402.03300#page=13)　在 GRPO 目标中找到 KL 项，再看下一页如何利用采样到的词元估计这项惩罚。
<!-- /study -->

## 一次评分怎样影响多个词元？

<a name="concept-2-65"></a>

**概念 2.65　结果监督**　结果监督根据最终结果给一份完整回答打分。在原论文介绍的这种 GRPO 训练方式中，同一回答里每个生成词元共用这份回答的相对优势[(Shao et al., 2024)](../references.md#r100)。例如“答案是 5”得分高于同组平均，用来组成这句话的词元都会收到正向反馈。即使某个回答先写错了算式又碰巧答对，最终得分也无法指出是哪一步推理出了问题。

<a name="lecture-2-65"></a>

<a name="lecture-2-65-focus"></a>

<!-- study 2.65 -->
***讲义***　[《Happy-LLM》 第 8 章 §8.1.3　奖励与可验证强化学习](https://datawhalechina.github.io/happy-llm/#/chapter8/第八章%20大模型强化学习?id=_813-奖励与可验证强化学习)　看数学题的规则判分器，区分最终答案正确、格式正确和每一步推理正确。

***课件***　[AIAA5032 第 6 周 · 强化学习（全 161 页）](../media/aiaa5032/week-06.pdf)　[GRPO 的组内比较、结果奖励与策略更新 · 第 155–159 页](../media/aiaa5032/week-06.pdf#page=155)　[定位第 158 页](../media/aiaa5032/week-06.pdf#page=158)　看一个回答的最终得分怎样影响整段回答中的多个词元。

***视频***　[斯坦福 CME295 第 4 讲 · 整条回答的优势如何用于各个词元 · 1:15:56–1:16:48](https://www.youtube.com/watch?v=3Vaj0Oka_t4&t=4556s)

***论文***　[Shao et al., 2024 · §4.1.2](https://arxiv.org/pdf/2402.03300#page=14)　读结果监督的定义。若一个答案只获得一个分数，它的各个词元如何分配优势？
<!-- /study -->

<a name="concept-2-66"></a>

**概念 2.66　组内标准化**　组内标准化先从每个得分中减去组内均值，再除以非零的组内标准差[(Shao et al., 2024)](../references.md#r100)。四个分数为 1、1、0、0 时，总体标准差是 0.5，标准化后得到 +1、+1、−1、−1。把答对数改为零或四，组内标准差都变成零。此时不能直接相除，算例把相对优势记为零，表示缺少组内优劣信号。全对和全错的平均质量仍有明显区别。

<a name="lecture-2-66"></a>

<a name="lecture-2-66-focus"></a>

<!-- study 2.66 -->
***讲义***　[《Happy-LLM》 第 8 章 §8.1.2　从 PPO 到 GRPO](https://datawhalechina.github.io/happy-llm/#/chapter8/第八章%20大模型强化学习?id=_812-从-ppo-到-grpo)　对照原始 GRPO 的标准化公式和书中只减均值的简化代码，比较两种优势的尺度。

***课件***　[AIAA5032 第 6 周 · 强化学习（全 161 页）](../media/aiaa5032/week-06.pdf)　[GRPO 的组内比较、结果奖励与策略更新 · 第 155–159 页](../media/aiaa5032/week-06.pdf#page=155)　[定位第 157 页](../media/aiaa5032/week-06.pdf#page=157)　把得分减去组内均值再除以标准差。若四份答案同分，分母会怎样？

***视频***　[斯坦福 CME295 第 4 讲 · 组内得分减均值、除以标准差 · 1:10:37–1:10:59](https://www.youtube.com/watch?v=3Vaj0Oka_t4&t=4237s)
<!-- /study -->

<a name="group"></a>

<!-- lab group -->
[互动算例 · 四次回答都正确时，还有组内差别吗？](https://enyandai.github.io/embodied-agents-guide/rl/grpo/#group)

<a name="concept-2-67"></a>

**概念 2.67　参考策略**　参考策略提供计算 KL 散度时的比较对象。生成这一组回答的旧策略另有用途，它的词元概率是计算新旧策略概率比时的分母[(Shao et al., 2024)](../references.md#r100)。沿着论文算法 1 看更新次序，每轮外层迭代开始时保存参考策略，每批采样前更新旧策略。两者起初可以相同，之后更新频率不同。读到逐词元截断时看旧策略，读到偏离惩罚时看参考策略[(Shao et al., 2024)](../references.md#r100)。

<a name="lecture-2-67"></a>

<a name="lecture-2-67-focus"></a>

<!-- study 2.67 -->
***课件***　[AIAA5032 第 6 周 · 强化学习（全 161 页）](../media/aiaa5032/week-06.pdf)　[GRPO 的组内比较、结果奖励与策略更新 · 第 155–159 页](../media/aiaa5032/week-06.pdf#page=155)　[定位第 159 页](../media/aiaa5032/week-06.pdf#page=159)　在流程图上区分负责采样的旧策略和约束偏移的参考策略。

***视频***　[斯坦福 CME295 第 4 讲 · 辨认训练期间保持固定的参考模型 · 1:13:34–1:14:10](https://www.youtube.com/watch?v=3Vaj0Oka_t4&t=4414s)

***论文***　[Shao et al., 2024 · 第 13–14 页](https://arxiv.org/pdf/2402.03300#page=13)　对照图 4 两条训练路径中的参考模型，再区分目标公式中的旧策略和参考策略。
<!-- /study -->

<a name="slides"></a>

<!-- slides -->
[完整课件下载](../appendix/slides.md)
