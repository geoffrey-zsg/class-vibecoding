---
description: 把一个章节/卡点/知识点打包成一份 reveal.js HTML PPT 草稿（类比 + Mermaid 图主导）
argument-hint: [必填：章节标题、卡点描述或自由 prompt]
---

委派给 **class-copilot** subagent：

参数：$ARGUMENTS

**第一步：搞清楚要做什么**

- 如果参数像"卡点：xxx"或指向具体卡点 → 读飞书"卡点 & 素材日志"找对应条目，把"关键类比"和"配图（Mermaid）"字段抽出来作为主素材
- 如果参数是知识点/章节标题（"什么是前后端"/"prompt 和 context 的区别"等）→ 直接基于教学方法论起草
- 参数模糊就反问 ZLS

**第二步：起草 deck**

参照 `decks/_example-what-is-api.html` 的风格和结构（**不要发挥**）：

| Slide | 内容 |
|------|------|
| 1 | 封面：标题 + 一句话副标题（"—— 用 XX 讲清楚"风格）|
| 2 | 引入场景：一个 ZTX 能秒代入的日常场景 |
| 3 | 类比（黄色 .analogy 框）：把概念映射到生活类比，列 3-4 个角色映射 |
| 4 | Mermaid 图：sequenceDiagram / flowchart，5-10 行内 |
| 5 | 关键 3 点（有序列表）：3 句话能记住 |
| 6 | 常见误区（红色 .pitfall 框）：1 个高频误解 + 真相澄清 |
| 7 | 封面式总结：一句话 + 引导（"下次 xxx 时想想这个画面"） |

**禁止**：
- 堆术语、长段落
- 一页超过 50 字（封面/总结除外）
- "学院派"风格——这是给文科生看的

**第三步：写文件**

直接 Write 到 `decks/<slug>.html`：
- slug：英文/拼音，短，含义清晰（`what-is-api`、`prompt-vs-context`、`frontend-backend`）
- 完整 HTML，包含 `_example-what-is-api.html` 那一套 CSS + reveal.js + Mermaid 脚本（直接 fork 那份的 head/script 不变，只改 slides 内容）

**第四步：报告**

告诉 ZLS：
- 生成的文件路径
- 浏览器打开命令：`xdg-open file:///path/to/file.html` 或直接告诉他拖到浏览器
- 让他打开看一眼，不满意就告诉你调
- 这一份**仅本地预览**，不写飞书

**风格守则**：
- 写 deck 时**严格遵守** class-copilot 的"教学方法论"段（类比优先 + Mermaid 简图优先）
- 颜色克制：蓝色强调 / 黄色类比 / 红色误区，不要再加别的
- 字号别折腾，沿用示例的 CSS
