# 具身智能体 · 本科生项目学习指南

[在线阅读](https://enyandai.github.io/embodied-agents-guide/) · [十二周学习计划](https://enyandai.github.io/embodied-agents-guide/guide/schedule/) · [参考资料](https://enyandai.github.io/embodied-agents-guide/references/) · [离线网页包](https://enyandai.github.io/embodied-agents-guide/embodied-agents-offline.zip) · [讨论区](https://github.com/EnyanDai/embodied-agents-guide/discussions)

戴恩炎 编　｜　香港科技大学（广州）人工智能学域　｜　中国科学技术大学极客中心

“拿起桌上的水瓶。”如果水瓶被挪动，谁来发现变化？怎样决定要不要重新定位？抓取动作又是怎么学会的？

这份指南面向大一、大二同学。每周约 4–6 小时。前两周先认识智能体，随后五周并行读强化学习和生成式模型，最后五周做一个[个人项目](https://enyandai.github.io/embodied-agents-guide/guide/project/)。有基础的同学可选[大模型与强化学习的协作实验](https://enyandai.github.io/embodied-agents-guide/guide/project/#collaboration)，分别研究训练时怎样改奖励、执行时怎样调技能。

| 学习顺序 | 先弄清的问题 | 课程与原文 | 练手选题 |
| --- | --- | --- | --- |
| 第 1–2 周 · [第一章　智能体系统](https://enyandai.github.io/embodied-agents-guide/agents/intro/) | 大模型怎样调用工具和技能，利用反馈决定下一步？ | [导读](book/agents/reading.md) | [主动询问、重新定位](book/agents/projects.md) |
| 第 3–7 周 · [第二章　强化学习基础](https://enyandai.github.io/embodied-agents-guide/rl/return/) | 如何用 MDP 描述任务？PPO、SAC 和 GRPO 怎样评价和更新策略？ | [算法对照与导读](book/rl/reading.md) | [定位误差、奖励设计](book/rl/projects.md) |
| 第 3–7 周 · [第三章　生成式模型基础](https://enyandai.github.io/embodied-agents-guide/generative/attention/) | 从注意力与 Transformer 到自回归和扩散，模型怎样生成机器人动作？ | [导读](book/generative/reading.md) | [指令改写、多条路径](book/generative/projects.md) |

## 按概念查阅

从[必懂概念清单](https://enyandai.github.io/embodied-agents-guide/guide/concepts/)进入任一小节。每个概念附简明解释和资料定位。例如[概念 1.11　执行循环](https://enyandai.github.io/embodied-agents-guide/agents/loop/#concept-1-11)、[概念 2.20　贝尔曼方程](https://enyandai.github.io/embodied-agents-guide/rl/planning/#concept-2-20)、[概念 3.28　动作离散化](https://enyandai.github.io/embodied-agents-guide/generative/vla/#concept-3-28)。

- [AIAA5032 课件索引](https://enyandai.github.io/embodied-agents-guide/appendix/slides/)按概念所在小节列出戴恩炎老师的课件原页。课程录像、讲义和论文另附参考编号，点击方括号可看出处与阅读提示。
- [中英文术语索引](book/appendix/glossary.md)按英文排序。需要补数学或编程时，查[补读索引](book/appendix/math.md)。
- 在[学习计划](https://enyandai.github.io/embodied-agents-guide/guide/schedule/)选择第一周的起始日，即可复制带日期的班级链接。勾选的概念、小节和周次只保存在自己的浏览器中。

## 离线阅读

下载上方的离线网页包，完整解压后打开主目录中的 `index.html`。正文、图版、六段案例录像、互动例题和搜索都能离线使用。外部课程、论文与 GitHub 讨论需要联网。在不同浏览器中，本地文件的阅读进度可能无法跨页保存。班级进度和日期分享建议使用在线版。

## 一起维护

- 有疑问可在 [Discussions](https://github.com/EnyanDai/embodied-agents-guide/discussions) 交流。正文中的「提问」会带上阅读位置。
- 用 [Issues](https://github.com/EnyanDai/embodied-agents-guide/issues/new/choose) 报告勘误和失效链接。修改正文见 [贡献指南](CONTRIBUTING.md)。
- 图文和录像出处见 [案例录像与图版](book/appendix/media.md)。各项素材的权利归原作者或相应权利人。阅读与引用请保留出处。

## 本地预览

使用 Node.js 24、npm 和 Python 3（仅用标准库打包离线版）。在仓库根目录运行以下命令。

```sh
npm ci --ignore-scripts
npm run build
npm test
npm start
```

打开 <http://127.0.0.1:4173/>。修改正文后重新运行 `npm run build` 并刷新。静态页面位于 `dist/`，不需要数据库或 API 密钥。合并到 `main` 后，GitHub Actions 构建、校验并发布 GitHub Pages。
