# WordSoul Mini 技术栈

> **决策时间**：2026-05-22
> **决策人**：ZLS（在 class-copilot 给出 trade-off 后拍板）

---

## 核心栈（必装、按引入时序）

| 层 | 技术 | 版本 | 引入周次 | 为什么选 |
|----|------|------|---------|---------|
| 前端框架 | Vue3（Composition API） | 3.x | W0-B | ZLS 选定；中文生态友好、文档质量高 |
| 构建工具 | Vite | 5.x | W0-B | Vue3 官方推荐，启动快、配置少 |
| 样式 | Tailwind CSS（Vite 插件版） | 3.x | W1 | utility-first，AI 写起来直接、不用维护额外 CSS 文件 |
| 状态管理 | Pinia | 2.x | W3 | Vue3 官方推荐，比 Vuex 简单 |
| 路由 | Vue Router | 4.x | W5 | Vue 官方路由 |
| 后端 | Node.js + Express | Node 20 LTS + Express 4 | W7 | 前后端同语言降低 ZTX 认知成本 |
| 数据库 | SQLite + better-sqlite3 | latest | W8 | 单文件数据库，零配置 |
| LLM API | **待定** | - | W9 | 候选：Claude API（ZLS 熟）/ OpenAI / 国产 |
| 前端部署 | GitHub Pages | - | W5 | 免费、跟 git 集成、简单 |
| 后端部署 | Railway / Render | - | W7 | 待选，按 W7 时实际情况定 |

---

## 后期点缀池（可选、可换、ZTX 真做到 W6+ 再选）

| 候选 | 适合什么场景 | 风险评估 |
|------|-------------|--------|
| Canvas 词汇地图 | 自定义可视化、节点关系图 | 🔴 高 — AI 写的 Canvas 代码 ZTX 无法 debug |
| Three.js 单词宇宙 | 炫酷 3D 效果 | 🔴 极高 — 同上 + 性能问题 |
| D3.js 数据可视化 | 学习数据图表 | 🟡 中等 — 比 Canvas 友好但 API 复杂 |
| Lottie 动画 | 引入设计师做的 JSON 动画 | 🟢 低 — 即插即用 |
| Web Audio API | 单词发音 | 🟢 低 — 浏览器原生 |
| **CSS Grid + Flexbox 模拟节点图** | 替代 Canvas 做词汇关系图 | 🟢 极低 — 用 ZTX 已学的工具 |

**当前默认**：W6+ 如果要做"词汇地图"功能，用 CSS Grid + Flexbox 模拟。Canvas / Three.js 不进核心路径。
**ZTX 真做到那一周时若有强烈兴趣**，再让 ZLS 评估要不要破例。

---

## 不用的（避坑清单）

| 不用 | 为什么 |
|------|--------|
| ❌ React / Svelte / Solid | ZLS 选定 Vue3，不切换。多框架对比留给以后 |
| ❌ TypeScript | 第一遍 vibecoding 不上 TS，少一层心智负担。AI 用 JS 写也完全够用 |
| ❌ Webpack / Rollup 手配 | 用 Vite 默认配置，不让 ZTX 接触构建配置 |
| ❌ Sass / Less | Tailwind 已经够用 |
| ❌ pnpm / yarn | 用 npm，少一个工具决策 |
| ❌ Docker | W7 后端部署直接用 Railway/Render，不上 Docker |
| ❌ ESLint / Prettier 复杂配置 | 第一遍不卷代码风格，AI 写出来啥样就啥样 |
| ❌ 单元测试框架 | vibecoding 第一遍不写单测，靠 ZTX 浏览器肉测 |

---

## 备注

- 这份技术栈是**起跑时的承诺**——ZTX 真开始做之后，遇到具体卡点可能需要调整。所有调整都要更新本文档，附 trade-off 说明。
- LLM API 的具体选择留到 W8 周末决定（W9 启动前），届时 ZLS 拍板。
