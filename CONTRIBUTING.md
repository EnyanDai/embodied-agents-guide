# 共同修订《具身智能体》

在 [Discussions](https://github.com/EnyanDai/embodied-agents-guide/discussions) 提问，在 [Issues](https://github.com/EnyanDai/embodied-agents-guide/issues/new/choose) 报告错字、失效链接和事实错误。请附上小节链接和相关原句。

## 修改概念

1. 从 `book/contents.json` 查到页面路径，修改 `book/` 中的 Markdown。先写定义，再用案例解释图中的关键步骤。保留概念编号、图片出处、视频和交互组件的标记。
2. 在 `book/concepts.json` 维护中英文名称、简释和编号。概念编号决定链接和阅读进度。新增图解后执行 `node scripts/illustrate.mjs` 更新第二、三章配图。
3. 在 `book/references.md` 中保留资料的稳定编号。正文采用 `[(Wu et al., 2023)](../references.md#r86)` 形式。`citations` 字段指定论文 PDF 页码；同一概念多次引用时可按出现顺序写成页码数组。原图的图注单独链接到图所在页。

## 更新学习资料

- `book/study-books.json` 记录在线讲义的小节地址、阅读提示和专题论文。每条提示说明该看哪一段、要弄清什么问题。
- 第一章用 `book/agent-reading.json` 和 `book/public-lectures.json` 记录课件与录像。第二、三章用 `book/lecture-ranges.json` 和 `book/course-video.json`。先核对内容，再填页段或视频时间。没有直接相关的课程时，可以只列论文或教程。
- 完整的 AIAA5032 课件放在 `book/media/aiaa5032/`，在 `book/slides.json` 填写页数、文件大小和 SHA-256。以 PDF 封面为第 1 页。需要更新预览时安装 pypdfium2 与 Pillow，运行 `python3 scripts/lecture-previews.py 6` 可单独处理第 6 周课件。
- 运行 `npm run sync` 更新 GitHub 可直接阅读的资料条目、术语表和资料索引。请在上述源文件中编辑资料，`<!-- study -->` 区域由脚本生成。

## 检查和提交

按 [README](README.md) 的步骤构建和测试。预览手机与桌面布局，实际打开修改过的资料，核对作者、版次、页码与时间。用 Pull Request 提交修改。
