# 具身智能体 · 本科生项目学习指南

戴恩炎　香港科技大学（广州）人工智能学域　｜　中国科学技术大学极客中心

[开始阅读](https://enyandai.github.io/embodied-agents-guide/)　[十二周学习计划](https://enyandai.github.io/embodied-agents-guide/guide/schedule/)　[概念清单](https://enyandai.github.io/embodied-agents-guide/guide/concepts/)　[资料索引](https://enyandai.github.io/embodied-agents-guide/appendix/slides/)　[离线网页包](https://enyandai.github.io/embodied-agents-guide/embodied-agents-offline.zip)

| 时间 | 从这里开始 | 主要讲义与课程 |
| --- | --- | --- |
| 第 1–3 周 | [智能体系统](book/agents/intro.md) | 《Hello-Agents》、斯坦福 CS329Z |
| 第 4–7 周 | [强化学习基础](book/rl/return.md) | 《动手学强化学习》、AIAA5032、斯坦福 CS224R |
| 第 4–7 周 | [大模型与生成式模型](book/generative/attention.md) | 《Happy-LLM》、AIAA5032、斯坦福 CME295 |
| 第 8–12 周 | [个人项目](book/guide/project.md) | 设计对照、记录结果、展示与复现 |

每个概念先给定义，再用论文或课件中的图表解释案例。图注链接到原页，图后列出相关讲义小节、课件页段或视频时间。点课件标题从该段开头读，点页码直达例题或定义。资料索引按整讲列出分节目录和 PDF 下载，页码从封面算起。点击正文中的作者和年份查原文。下载离线版后，解压并打开 `index.html` 即可阅读、翻阅课件和播放案例录像。外部教材、网课、论文及斯坦福原始 PDF 需联网。

## 一起维护

- 在 [Discussions](https://github.com/EnyanDai/embodied-agents-guide/discussions) 提问，或通过 [Issues](https://github.com/EnyanDai/embodied-agents-guide/issues/new/choose) 报告勘误与失效链接。修改正文见[贡献指南](CONTRIBUTING.md)。
- 图文和录像出处见[案例录像与图版](book/appendix/media.md)及正文图注。各项素材的权利归原作者或相应权利人。

## 本地预览

使用 Node.js 24、npm 和 Python 3，在仓库根目录运行以下命令。

```sh
npm ci --ignore-scripts
npm run build
npm test
npm start
```

打开 <http://127.0.0.1:4173/>。生成的网页位于 `dist/`。首次完整构建后，修改文字可用 `BOOK_PREVIEW=1 node scripts/build.mjs` 刷新网页。正式发布前重新构建离线包并测试。合并到 `main` 后，GitHub Actions 自动构建、校验并发布。
