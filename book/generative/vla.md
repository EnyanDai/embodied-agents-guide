# 视觉语言动作模型与 OpenVLA

回到[图 3.1](./attention.md#fig-3-1)。指令说要拿哪种颜色的杯子，图像给出它的位置。视觉语言动作模型（VLA）把两者结合起来，预测夹爪下一步怎样移动。它可以用来实现第一章中大模型调用的[抓取技能](../agents/skills.md)。[23](../references.md#r23)[81](../references.md#r81)

<a name="video-03-openvla"></a>

<!-- video 03-openvla -->
[▶ OpenVLA 按颜色取杯 · 00:04.5](../media/03-openvla.mp4)　[按时间点观察](https://enyandai.github.io/embodied-agents-guide/generative/vla/#video-03-openvla)

## 七个词元如何表示一步动作？

原版 OpenVLA 论文图 2[24](../references.md#r24)画的是把茄子放进碗里。把图中的输入换成取蓝杯的画面和指令，沿箭头往右看。

1. **读图和指令。** DINOv2 和 SigLIP 提取图像特征。投影层把拼接后的特征映射到词向量空间，与指令一起送入语言模型。
2. **把示范动作写成词元。** 一次动作有三个平移分量、三个旋转分量和一个夹爪开合量。每个分量的取值范围各分成 256 个区间。以水平位移为例，落在哪个区间，就用对应的动作词元表示。
3. **预测并解码。** 模型用[下一词元预测](./language.md)学习示范，训练时只对动作词元计算交叉熵。执行时依次生成七个词元，解码成七个数值，共同组成一次控制指令。见论文 §3.2[24](../references.md#r24)。

听 Pertsch 课程 34:07 的动作编码和 49:17 的解码[92](../references.md#r92)。如果两次位移落在同一区间，解码后还能分辨它们相差多少吗？

<a name="slides"></a>

<!-- slides -->
[AIAA5032 课件](../appendix/slides.md)　[W12 p.78](../media/aiaa5032/w12-078.jpg) · [W12 p.81](../media/aiaa5032/w12-081.jpg) · [W12 p.82](../media/aiaa5032/w12-082.jpg)
