# 共同修订《具身智能体》

在 [Discussions](https://github.com/EnyanDai/embodied-agents-guide/discussions) 提问，在 [Issues](https://github.com/EnyanDai/embodied-agents-guide/issues/new/choose) 报告错字、失效链接和事实错误。请附上小节链接和相关原句。

## 修改概念

1. 从 `book/contents.json` 查到页面路径，修改 `book/` 中的 Markdown。先写定义，再用案例解释图中的关键步骤。保留概念编号、图片出处、视频和交互组件的标记。
2. 在 `book/concepts.json` 维护中英文名称、简释和编号。概念编号决定链接和阅读进度。每个概念依次写定义段、以 `**案例　标题**` 开头的引入、原图与图注、读图解说，最后用 `<!-- /concept -->` 收尾。第二、三章的论文图表保存在 `book/media/studies/`，以概念编号命名，如 `2.10a.webp`。课件整页可复用 `book/media/aiaa5032/` 里的预览图。
3. 在 `book/references.md` 中保留资料的稳定编号。正文采用 `[(Wu et al., 2023)](../references.md#r86)` 形式。`citations` 字段指定论文 PDF 页码。同一概念多次引用时可按出现顺序写成页码数组。图注写清论文图号或课件周次，单独链接到原始 PDF 的具体页。裁剪后应保留图例、坐标与单位。解说应指出图中可核对的现象和结论的适用范围。

## 更新学习资料

- `book/study-books.json` 记录在线讲义的小节地址、阅读提示和专题论文。每条提示说明该看哪一段、要弄清什么问题。
- 在 `book/lecture-ranges.json` 按整讲分节。AIAA5032 用周次（补充讲义用 `T`），斯坦福 CS329Z 用 `cs` 加讲次。第一节从封面第 1 页开始，每节只填起始页 `start` 和标题 `title`，下一节之前的所有页都属于本节。最后一节延伸到 PDF 末页。
- 在对应小节的 `concepts` 下填概念编号、重点页和阅读提示，如 `"2.20": [65, "固定向东的策略，逐项检查期望值。"]`。同一页可以有几个概念。每个概念最多关联一段课件。若同一节用到不同周的课件，阅读器会按讲次分组显示所有概念入口。目录也应保留未指定概念的节。
- 第一章在 `book/public-lectures.json` 登记课件，`book/agent-reading.json` 标视频。第二、三章用 `book/course-video.json` 记录每段视频的课程、讲次、链接、开始和结束时间（分钟:秒）。同一录像内，相邻片段可以首尾相接。直接涉及某个概念的讲义或视频缺失时，可提供相关论文的具体章节或图表。
- 完整的 AIAA5032 课件放在 `book/media/aiaa5032/`，在 `book/slides.json` 填写页数、文件大小和 SHA-256。以 PDF 封面为第 1 页。若原页脚不同，`footerRuns` 用 `[PDF 起页, PDF 末页, 对应的首个页脚数字]` 记录连续段，仅作为阅读提示。更换文件时重新核对这些数字。需要更新预览时安装 pypdfium2 与 Pillow，运行 `python3 scripts/lecture-previews.py 6` 可单独处理第 6 周课件。
- 运行 `npm run sync` 更新 GitHub 可直接阅读的资料条目、术语表和资料索引。请在上述源文件中编辑资料，`<!-- study -->` 区域由脚本生成。

## 检查和提交

按 [README](README.md) 的步骤构建和测试。预览手机与桌面布局，实际打开修改过的资料，核对作者、版次、页码与时间。用 Pull Request 提交修改。
