# W0：概念启蒙 + 环境搭建

> **本周双任务**：
> - **W0-A**：用 vanilla HTML/CSS/JS 写一个"潦草输入 vs 整理后笔记"对照页面
> - **W0-B**：用 Vue3 + Vite 把同一个页面重做一遍
>
> **预计时间**：8-10 天（工作日晚 30-60min × 5-6 次 + 周末整块 × 1）
> **关键产出**：两个版本的 English Notes 首页（vanilla 版 + Vue 版），各能在浏览器看到

---

## 本周教学目标

1. ZTX 第一次"在自己电脑上做出一个能看的网页"，建立**成功体验**
2. 通过亲手做 **vanilla → Vue 迁移**，真切感受框架解决了什么问题
3. 把工具盲区炸光：终端、文件路径、Node、npm、浏览器双击打开、DevTools 基础
4. **建立产品意识**：W0 还没做 AI，先让她想清楚"整理后的笔记应该长什么样"——这是 prompt 工程的前置

---

## 前置阅读（ZTX 启动前必读）

1. [`../../_shared/concepts/01-html-to-framework.md`](../../_shared/concepts/01-html-to-framework.md)：建立概念地图
2. [`../../_shared/concepts/02-chrome-devtools.md`](../../_shared/concepts/02-chrome-devtools.md)：Elements + Console 部分

读完两份的"自检三问"答得上来，才能进入下面的任务。

---

## W0-A：vanilla HTML 首页

**目标**：用一个 `index.html` 文件做出 English Notes 首页静态版，浏览器双击打开能看到：左边"潦草输入"、右边"整理后的笔记"对照。

**注意**：W0 阶段**不调任何 AI**。整理后的笔记是 ZTX 自己**手填的目标格式**——这一步是设计需求，不是技术实现。

**时长**：工作日 2-3 个晚上 + 周末半天

### 给 Codex 的提示词（ZTX 复制粘贴）

```
我在做一个"潦草英语笔记自动整理工具"叫 English Notes，这是练手项目。
现在是第 0 周第 1 阶段（W0-A），目标是只用一个 .html 文件
（不用任何框架），做出对照展示的静态版页面。

要求：
1. 一个 index.html 文件，HTML + CSS（写 <style> 里）+ JS（写 <script> 里）
2. 页面布局：
   - 顶部标题 "English Notes"
   - 副标题 "把潦草的英文笔记 → 整理成可背可记的语块"
   - 中间分左右两栏：
     * 左栏：标题"我记的潦草笔记"，下面显示一段 mock 输入（见下）
     * 右栏：标题"AI 整理后"，下面显示对应的整理后笔记卡片（见下）
   - 底部说明"W0 阶段先手填整理后内容，W4 起接 AI 自动生成"
3. 风格：浅色背景、字体清爽、左右栏对照感强（用边框 / 卡片分隔）
4. mock 数据（ZTX 真实笔记，请直接用进去）：

【潦草输入示例】
too big for you to handle on your own
never mind（有点不耐烦的语气，总是被打断）
That's gonna be dilicious
Free muffin sample spectacular
We need all the help we can get
I can't thank you enough for this help
I was acting a bit stubborn
crazy contraption
I know what's your up to（有点恶意）
Lame

【整理后输出示例】（每一条做成一张卡片，包含以下字段）
- 原文（如果有拼写错误，标出来）：That's gonna be dilicious
- 纠错：delicious（不是 dilicious）
- 含义：那肯定很好吃
- 语气/场景：开心夸张、生活化
- 值得偷的点：gonna 是 going to 的口语缩写；以后还会经常听到 gotta / kinda / wanna
- 例句：This pizza's gonna be delicious!

5. 请一步一步带我做：
   - 先生成完整 HTML 内容给我
   - 告诉我保存到哪、文件名叫什么
   - 怎么用浏览器打开它
   - 如果效果不对，怎么用 Chrome DevTools 检查

我现在的电脑环境：[ZTX 自己填：Windows / Mac / Linux]
我准备把项目文件放在：[ZTX 自己填路径，比如 ~/english-notes/]
```

### 预期产出

- 一个 `index.html` 文件
- 浏览器双击打开能看到：左右对照的"潦草输入 vs 整理后"页面
- 至少展示 3-5 条 ZTX 真实笔记的整理样本

### 卡点诊断辅助（给 ZLS）

| 可能卡点 | 类型标签 | 第一招怎么救 |
|---------|---------|-------------|
| 不知道文件存哪 | #工具问题 | 引导她创 `~/english-notes/` 文件夹 |
| 双击 .html 没打开 / 用记事本打开了 | #工具问题 | 教"右键 → 打开方式 → Chrome" |
| Codex 写出来一堆她看不懂的 CSS | #指挥AI | 让她让 Codex 在每段加注释 / 拆分步生成 |
| 不理解"为什么 W0 不做 AI" | #概念问题 | 类比：先画好菜谱，再去厨房做菜——不画清楚菜谱就做菜会乱套 |
| 整理后的格式她不知道想要什么 | #判断对错 | **重点**：让她想想以前 GPT 整理的版本里哪些她喜欢、哪些她嫌啰嗦 |

---

## W0-B：Vue3 + Vite 环境 + 首页迁移

**目标**：装 Node + Vite，把 W0-A 那个 vanilla 首页**用 Vue3 重做一遍**，跑 `npm run dev` 能看到同样的页面。

**时长**：周末整块（2-3 小时，可能因环境问题延长到 4-5 小时）

### 给 Codex 的提示词（ZTX 复制粘贴）

```
我已经完成了 English Notes 项目的 W0-A 阶段
（用纯 HTML 做了一个左右对照的静态版首页）。
现在要进入 W0-B：把同样的页面用 Vue3 + Vite 重做。

我目前的电脑环境：[ZTX 填 Windows/Mac/Linux + 是否装过 Node.js]

请一步一步带我做：

1. 先帮我检查电脑有没有 Node.js（教我在终端打什么命令查），
   没有的话教我装最新 LTS 版（不要装太新的）
2. 用 `npm create vite@latest english-notes-vue -- --template vue`
   在 W0-A 项目的旁边新建一个 Vue 项目
   （项目名叫 english-notes-vue，跟 W0-A 区分开）
3. 用一句话级别解释项目目录里每个东西是干嘛的：
   src/ 、 public/ 、 node_modules/ 、 package.json 、 vite.config.js
4. 跑 `npm install` + `npm run dev` 启动开发服务器，
   告诉我应该看到什么提示、用什么浏览器地址打开
5. 然后把我 W0-A 的 index.html 内容，**迁移**到 Vue 项目里：
   - 整体页面放到 src/App.vue
   - 把"笔记卡片"做成单独的组件 src/components/NoteCard.vue
   - 笔记数据放在 App.vue 的 JS 里（每条数据是个对象，
     包含原文、纠错、含义、语气场景、值得偷的点、例句），
     通过 props 传给 NoteCard
6. 改完后跑 `npm run dev` 验证能看到和 W0-A 一样的左右对照页面
7. 每一步都告诉我接下来跑什么命令、应该看到什么。
   报错就把终端里的红字复制给你

我之前那个 index.html 内容是：
[ZTX 自己粘贴]
```

### 预期产出

- 一个 `english-notes-vue` 文件夹，Vue 项目结构
- `npm run dev` 跑起来，终端显示 `Local: http://localhost:5173/`
- 浏览器打开 `localhost:5173` 看到**与 W0-A 一样的左右对照首页**
- 关键体验：**同样的页面用两种方式做出来，体会 Vue 的组件化价值**

### 卡点诊断辅助（给 ZLS）

| 可能卡点 | 类型标签 | 第一招怎么救 |
|---------|---------|-------------|
| Node.js 装不上 / 版本不对 | #工具问题 | 用官网 LTS 安装包 |
| `npm install` 卡死 / 网络错 | #工具问题 | 教换淘宝镜像：`npm config set registry https://registry.npmmirror.com` |
| 终端找不到 npm | #工具问题 | 关掉重开终端 / 检查环境变量 |
| 看不懂 `.vue` 三段式结构 | #概念问题 | 回去读 `_shared/concepts/01-html-to-framework.md` 第 6 节 |
| 不理解"为什么要做成 NoteCard 组件" | #概念问题 | 让她想象：她真用这个工具，每天会产生 5-10 条笔记——难道每条都复制粘贴一段 HTML？组件 = 写一次到处用 |
| Codex 一次给的代码量太大看蒙了 | #指挥AI | 让她让 Codex 分步给（"先只给 App.vue"） |

---

## 本周三问检查（W0 结束时 ZLS 跟 ZTX 视频时问）

按照 [`../../_shared/teaching-method.md`](../../_shared/teaching-method.md) "每周三问检查机制"：

### 问题 1（故障定位）

> "如果 `npm run dev` 跑不起来，你能不能说出至少 3 种可能的原因？"

参考答：Node.js 没装好 / 依赖没装（没跑 `npm install`）/ 端口被占（5173）/ 代码有语法错误。

### 问题 2（指挥颗粒度）

> "如果让你给页面加个'笔记数量'的统计显示（比如顶部显示'共 5 条笔记'），你会怎么告诉 Codex？"

参考答（她应该说三件事）：加在哪里、显示什么内容、数据从哪来。

### 问题 3（代码直觉）

> "你看你 W0-B 的 `App.vue` 文件，能不能指出'这是模板、这是 JS、这是样式'三部分？"

参考答：能指出 `<template>` / `<script>` / `<style>` 三个标签。

### 判定

- 三个都到位 → **W1 开跑**（笔记列表 UI + Tailwind）
- 任一不到位 → **W0 留一周补**，不要赶 W1

---

## 本周预期工具/概念盲区（事后由 ZLS / class-copilot 对照真实卡点填）

| 工具 / 概念 | 是否暴露 | 真实卡点描述 | 对应进阶章节候选 |
|------------|---------|------------|----------------|
| 终端基础（cd / ls / pwd） | ☐ | | 终端工作台 |
| 文件路径（绝对 vs 相对） | ☐ | | 文件系统认知 |
| Node.js 安装 / 版本管理 | ☐ | | 运行时环境 |
| npm 基本命令 | ☐ | | 包管理器入门 |
| Vue 项目目录结构 | ☐ | | Vue3 入门 |
| 浏览器双击打开 .html | ☐ | | 浏览器基础 |
| DevTools Elements / Console | ☐ | | 浏览器调试 |
| 组件复用思想 | ☐ | | 组件化思维 |
| 设计需求的能力（"我想要什么"） | ☐ | | 产品思维（vibecoding 独有） |

W0 完成后 ZLS 跑 `/distill-stash` 把真实卡点沉淀进去。

---

## ZTX 反馈模板（W0 结束后由 Codex 自动 append 到飞书"卡点&素材日志"）

```
### YYYY-MM-DD · english-notes W0 完成反馈

**做完了吗**：W0-A ☐ / W0-B ☐
**两个版本首页都能跑吗**：☐
**预期产出对照**：（贴截图或描述）

**这周遇到的卡点**：
1. （ZTX 描述场景，Codex 整理成 [AI讲清就通] / [需ZLS救火] / [认知盲区] 三类）
2. ...

**本周新学的概念里，让你"啊原来是这样"的是哪个**：
（ZTX 自己写一句）

**本周让你最懵的是哪个**：
（ZTX 自己写一句）

**对比 vanilla 和 Vue 两个版本，你感受到 Vue 解决了什么问题**：
（开放栏，可空。这道题是体悟"为什么需要框架"的关键，但不强求一定答得出）

**关于'整理后的笔记应该长什么样'，你最在意的格式是什么**：
（这道题是为 W4 prompt 工程做准备的素材）

**给老师的话 / 想问的问题**：
（开放栏）
```

---

## ZLS 审查清单（W0 启动前请过一遍）

- [ ] W0-A Codex 提示词读一遍，mock 数据是否合适、整理格式是否对得上 ZTX 真实想要的样子
- [ ] W0-B Codex 提示词读一遍，项目名 `english-notes-vue` 跟 W0-A 是否区分得开
- [ ] 三问检查问题是否符合你想测的能力
- [ ] 预期工具盲区表是否漏了什么
- [ ] 反馈模板末尾"整理格式偏好"那道题是否合适（这是 W4 prompt 工程的关键铺垫）
