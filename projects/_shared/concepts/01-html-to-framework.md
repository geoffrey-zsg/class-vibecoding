# 从 HTML 到现代框架：你需要建立的概念地图

> **适合**：第一次接触现代前端开发的初学者
> **读完你应该能**：说出 HTML/CSS/JS 各自的角色、看到 Vue/React 项目时不再觉得它是黑魔法、听 AI 助手说 "vanilla / 组件 / 框架" 时不懵

---

## 1. 网页的三件套：HTML / CSS / JS

类比：盖房子三道工序。

| 阶段 | 盖房子 | 做网页 |
|------|--------|--------|
| 1. 搭骨架 | 砌砖墙、装门窗 | **HTML**（结构） |
| 2. 装修 | 刷漆、铺地板、摆家具 | **CSS**（样式） |
| 3. 装电器 | 灯、电视、空调 | **JavaScript**（行为大脑） |

- 只有 HTML → 房子能站，但灰扑扑没装修
- 加 CSS → 房子好看了，但按什么按钮都没反应
- 加 JS → 按下按钮灯亮、电视开

```mermaid
flowchart LR
    HTML[HTML<br/>结构骨架] --> page[一个网页]
    CSS[CSS<br/>装修样式] --> page
    JS[JavaScript<br/>行为大脑] --> page
```

**关键认知**：这三件套是浏览器**原生支持**的。你电脑装上 Chrome 就能用，不用装任何东西。一个 `.html` 文件双击就能打开。

---

## 2. vanilla 这个词

"Vanilla"（香草）在西方文化里是冰淇淋最朴素的口味。编程圈用它表示：**不加任何额外东西的原版**。

- **vanilla HTML/CSS/JS** = 不用框架、不用库、不用构建工具的纯原生写法
- 一个 `.html` 文件双击就能打开 = vanilla
- 需要 `npm run dev` 才能起来的项目 = **不是** vanilla

AI 助手经常会问 "用 vanilla 实现还是用框架"——你听得懂就行。

---

## 3. "页面" vs "应用"

打开传统网站（比如百度搜索）vs 打开 Notion，体感完全不同：

| 传统网页（MPA） | 单页应用（SPA） |
|---------|----------------|
| 点链接 → 整张页面刷新 | 点链接 → 只换内容、不刷新 |
| 浏览器去服务器下载新页面 | 已下载好，JS 在前端切换内容 |
| 像翻**实体书**（每页换一张纸） | 像**Kindle 阅读**（屏幕上字变了，纸没换） |

```mermaid
flowchart TB
    book[实体书翻页] -->|换整张纸| new[新一页]
    kindle[Kindle 翻页] -->|屏幕字变了| same[同一块屏]
```

### 名字怎么来的

- **SPA** = **S**ingle **P**age **A**pplication = 单页应用
- **为什么叫"单页"**：浏览器从头到尾只加载了 **1 个 HTML 文件**。所谓"换页面"全是 JS 在前端把 DOM 改了——纸没换，只是上面的字变了
- **MPA**（**M**ulti **P**age **A**pplication，多页应用）是它的对照：每次跳转都换一张新的 HTML 纸

### 那 SPA 里怎么实现多个"页面"？

既然只有一个 HTML，"首页 / 详情页 / 设置页"这种切换是怎么实现的？答案：**路由（router）**——
一个专门负责"看 URL 决定显示哪块内容"的库（如 Vue Router、React Router）。这是后续会用到的概念，先有印象。

Vue3 + Vite 默认产出就是 SPA；React + Next、Svelte + SvelteKit 等同代框架也以 SPA 为主流形态。

---

## 4. 为什么需要框架：从"自己改 DOM"到"数据驱动 UI"

vanilla HTML/JS 写小页面没问题，但应用一变大，**你会被"改 DOM"的杂活累死**。框架的核心卖点就是替你接管这部分。

### vanilla 写法：数据变了 → 你亲自挖 DOM

假设页面顶部有个"购物车数量"显示，旁边按钮按一下加 1：

```js
let count = 0;
button.addEventListener('click', () => {
  count++;
  // 自己找到那个 span，自己改它的文字
  document.getElementById('cartCount').textContent = count;
});
```

数据变了你得**亲自跑到 DOM 里改文字**。一处显示还能撑住，10 处地方都显示购物车数量都得手动同步——容易漏、容易写错。

### 框架写法：改数据，UI 自动跟

Vue 里同样的事：

```vue
<button @click="count++">加一</button>
<span>{{ count }}</span>
```

你只改 `count` 这个变量，Vue 自动把所有用到它的 UI 全部更新。这个能力叫 **响应式（reactivity）**——数据是源头，UI 是它的镜像。

```mermaid
flowchart LR
    subgraph vanilla 写法
        d1[数据变了] -->|你手动改 DOM| ui1[UI 更新]
    end
    subgraph 框架写法
        d2[数据变了] -->|框架自动追踪并更新| ui2[UI 更新]
    end
```

### 类比

- vanilla = 你手抄文档，每改一次原文要在抄本里**每一处**自己找、自己改
- 框架 = 协同文档（Google Docs / Notion），原文一改所有协作者那边自动同步

**所以"为什么用框架"的真答案**：因为应用一旦有"数据 ↔ UI"的来回，vanilla 会让你被"手动同步"的杂活吞掉。React / Vue / Svelte 各家具体实现不同，但卖点都是同一个：**让你只操心数据，UI 交给框架**。

---

## 5. 库 / 框架 / 工具链：搞清这三个就不懵了

这是新手最容易搅成一团的三个词。

### 类比表

| 概念 | 一句话定义 | 类比 |
|------|----------|------|
| **库**（library） | 你主动调用的工具箱 | 厨房里的菜刀、汤勺，你用它，它不管你 |
| **框架**（framework） | 你按它的规矩组织代码 | 整套厨房的装修，你得按它的布局走 |
| **工具链**（toolchain） | 帮你把源代码翻译成最终能跑的代码 | 装修队 + 监理 |

### 一句话区分：库 vs 框架

> **你调用库；框架调用你。**

- 用**库**：你写主流程，遇到要用的功能时调用它（"切个菜：菜刀.切(土豆)"）
- 用**框架**：你按框架的规矩填空（"Vue 说每个组件长这样，你按这个模板写"）

### 一个典型 Vue3 项目用到的（示例）

- **框架**：Vue3
- **工具链**：Vite（开发服务器 + 翻译器）、Tailwind（CSS 工具链）
- **库**：axios（发送网络请求的库，等到要调外部 API 时再装）

```mermaid
flowchart LR
    you[你] -->|按 Vue 约定写| vue[Vue3 框架]
    you -->|主动调用| axios[axios 库]
    src[.vue 源代码] -->|Vite 翻译| browser[浏览器能跑的代码]
```

---

## 6. 项目目录里会看到的三大件：npm / node_modules / package.json

第一次拿到一个 Vue（或任何现代前端）项目，目录里会有：

```
my-project/
├── package.json
├── package-lock.json
├── node_modules/        ← 几百兆，文件多到滚不到底
├── src/
└── ...
```

`node_modules/` 和 `package.json` 是新手三大困惑之首，先把它们认清。

| 名字 | 是什么 | 类比 |
|------|------|------|
| **npm** | 包管理器，命令行工具（敲 `npm install` 那个） | App Store / 应用商店 |
| **package.json** | 项目的"购物清单"：列了依赖哪些库、版本范围、跑什么命令 | 餐厅菜单 |
| **node_modules/** | npm 按购物清单**真把库下载下来**堆在这里的地方 | 餐厅冷库 |

### 工作流程

```mermaid
flowchart LR
    pj[package.json<br/>购物清单] -->|npm install| nm[node_modules/<br/>下载下来的库]
    nm --> code[你的代码 import 用]
```

1. 你看着 `package.json` 知道项目需要哪些库
2. 跑 `npm install`，npm 按这份清单去网上下载，全部塞进 `node_modules/`
3. 你的代码 `import` 时，从 `node_modules/` 里取

### 几个新手必知的事

- **`node_modules/` 不进 Git**：太大、能重新下载，所以 `.gitignore` 默认把它排掉。新项目拷贝下来必须先跑 `npm install` 自己生成一份
- **`package-lock.json` 是锁版本的**：记录每个依赖的**具体版本**，确保所有人电脑上装出的库版本一致，别手动改它
- **npm 不是唯一选项**：还有 yarn、pnpm，作用一样、命令略不同，初学先用 npm 即可

---

## 7. 组件 vs 插件：另一对容易混的词

| 概念 | 一句话定义 | 类比 |
|------|----------|------|
| **组件**（component） | UI 的可复用块 | 乐高积木块 |
| **插件**（plugin） | 给框架/工具增加新能力的扩展 | 给电钻装不同钻头 |

举例：
- 一个"卡片"（笔记卡片、商品卡片、用户卡片……）是**组件**——一处写好，到处复用
- Tailwind 是 Vite 的一个**插件**——它给 Vite 增加了"处理 Tailwind 样式"的能力

```mermaid
flowchart LR
    card[卡片<br/>组件] -->|复用| list[列表页]
    card -->|复用| detail[详情页]
    card -->|复用| search[搜索页]
```

---

## 8. 为什么 `.vue` 文件浏览器打不开？

等你开始写第一个 `.vue` 文件，会发现它**双击打不开**。为什么？

**因为浏览器只懂 HTML/CSS/JS 三件套。** `.vue` 不是这三件套，它是 Vue 自己的源代码格式（混合了 HTML/CSS/JS + Vue 语法）。

需要 **Vite**（构建工具）把 `.vue` **翻译**成浏览器能跑的 HTML/CSS/JS。这就是为什么 Vue 项目要跑 `npm run dev`——它启动 Vite，Vite 实时翻译你的源代码给浏览器。

```mermaid
flowchart LR
    src[.vue<br/>你写的源代码] -->|Vite 翻译| out[HTML/CSS/JS<br/>浏览器能跑的]
    A[中文菜谱] -->|厨师翻译| B[英文菜单·客人看的]
```

---

## 9. 你以后一定会遇到的几个词（点到为止）

| 词 | 一句话 | 现在要不要懂 |
|----|------|-------------|
| **DOM** | 浏览器把网页解析成的"树状结构"，每个 HTML 元素是一个节点 | 知道有就行 |
| **API** | 一个程序提供给另一个程序的"调用方法" | 用到时再深入 |
| **Bundle** | 打包后的最终文件（Vite 帮你弄好） | 不必懂 |
| **HMR** / Hot Reload | 改代码不刷新就能看到效果，Vite 的能力 | 知道有就行 |
| **SSR / Hydration** | 服务端渲染 + 客户端激活，SPA 的进阶形态 | **不必懂** |

原则：**不卡就不查**——这些词不影响你下一步，先做项目。等真碰到了再回来查。

---

## 读完自检五问

1. HTML / CSS / JS 各管什么？
2. SPA 为什么叫"单页"？里面怎么实现多页切换？
3. 为什么应用一变大就需要框架？vanilla 写法的痛点是什么？
4. 库和框架的区别是什么？
5. `package.json` 和 `node_modules/` 分别是什么？为什么 `node_modules/` 不进 Git？

答得上来 → 可以进入后续动手任务。
答不上来 → 回来重看对应的小节，或问你的 AI 助手。
