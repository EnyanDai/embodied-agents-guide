# 具身智能体 · 本科生项目学习指南

[在线阅读](https://enyandai.github.io/embodied-agents-guide/) · [十二周学习计划](https://enyandai.github.io/embodied-agents-guide/guide/schedule/) · [参考资料](https://enyandai.github.io/embodied-agents-guide/references/) · [离线网页包](https://enyandai.github.io/embodied-agents-guide/embodied-agents-offline.zip) · [讨论区](https://github.com/EnyanDai/embodied-agents-guide/discussions)

戴恩炎 编　｜　香港科技大学（广州）人工智能学域　｜　中国科学技术大学极客中心

为什么抓取时要允许重试？换一个颜色词，机械臂会伸向哪里？开抽屉失败后，下一步该做什么？

面向大学一、二年级同学。每周约 4–6 小时，从三类机器人实验进入强化学习、生成式模型和智能体，最后五周独立完成一个小型对照研究。

| 阅读次序 | 学习重点 | 课程与文献 | 个人选题 |
| --- | --- | --- | --- |
| [第一章　强化学习](book/rl/return.md) | 固定策略、动作价值、奖励设计 | [导读](book/rl/reading.md) | [定位误差、奖励与停稳](book/rl/projects.md) |
| [第二章　生成式模型](book/generative/language.md) | 词元、OpenVLA、扩散策略 | [导读](book/generative/reading.md) | [指令改写、接近路径](book/generative/projects.md) |
| [第三章　智能体](book/agents/loop.md) | 执行循环、技能调用、反馈与评估 | [导读](book/agents/reading.md) | [主动询问、重新定位](book/agents/projects.md) |

在网页的学习计划中选择第一周的起始日，即可复制带日期的班级链接。读完的节与完成的周只保存在各自的浏览器中。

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
