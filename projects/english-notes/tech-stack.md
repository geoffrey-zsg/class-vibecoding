# english-notes 技术栈

> **决策时间**：2026-05-22（从 WordSoul Mini 复用 + 调整）
> **决策人**：ZLS

---

## 核心栈（必装、按引入时序）

| 层 | 技术 | 版本 | 引入周次 | 为什么选 |
|----|------|------|---------|---------|
| 前端框架 | Vue3（Composition API） | 3.x | W0-B | ZLS 选定；中文生态友好 |
| 构建工具 | Vite | 5.x | W0-B | Vue3 官方推荐，启动快 |
| 样式 | Tailwind CSS（Vite 插件版） | 3.x | W1 | utility-first，AI 写起来直接 |
| 状态管理 | Pinia | 2.x | W3 | Vue3 官方推荐 |
| 路由 | Vue Router | 4.x | W5 | Vue 官方路由 |
| **LLM API（前端直调）** | **待定，候选见下** | - | **W4** | 比 WordSoul 提前 5 周接入 |
| 后端 | Node.js + Express | Node 20 LTS + Express 4 | W7 | 主要目的是保护 API key |
| 数据库 | SQLite + better-sqlite3 | latest | W8 | 单文件数据库，零配置 |
| 前端部署 | GitHub Pages | - | W5 | 免费、跟 git 集成 |
| 后端部署 | Railway / Render | - | W7 | 待选 |

---

## LLM API 选型（W4 之前决定）

| 候选 | 优势 | 劣势 | 推荐度 |
|------|------|------|--------|
| **Claude API**（Anthropic） | ZLS 熟、整理任务效果好、长文本强 | 国内调用要走代理 / 经第三方 | ⭐⭐⭐ |
| OpenAI API | 文档最全、生态成熟 | 同上需代理；GPT-4o 不便宜 | ⭐⭐ |
| DeepSeek API | 国内可直连、便宜、ZTX 已熟悉 | 整理任务效果待验证 | ⭐⭐⭐ |
| Kimi / 智谱 / 通义 等国产 | 国内可直连 | ZLS / ZTX 不熟 | ⭐ |

**建议起手用 DeepSeek**（国内直连 + 便宜 + ZTX 已会用 DeepSeek），W9 多模型对比阶段再加 Claude / GPT 做对照。

---

## API Key 安全策略（这是本项目独有的纪律）

| 阶段 | 策略 | 风险 |
|------|------|------|
| W4-W6（前端直调） | API key 放本地 `.env` 文件，`.env` **必须**加进 `.gitignore` | ⚠️ key 泄露到公网 = 几小时被盗刷光 |
| W5 上线 GitHub Pages | **绝不**把 key 提交到 git；用环境变量或临时手填 | 同上 |
| W7 起（后端代理） | 前端只调自己的后端，后端持有 key | ✅ 推荐做法 |

**class-copilot 任务起草时必须强调**：
- 任何提到 API key 的任务都要附带"安全 checklist"
- ZTX 第一次接触 API key 时，强制让她检查 `.gitignore`
- 如果发现 key 不小心 commit 了，立即吊销 + 重新生成

---

## 后期点缀池（可选、可换）

| 候选 | 适合什么场景 | 风险 |
|------|-------------|-----|
| Markdown 渲染器（marked.js / markdown-it） | 整理后的笔记用 markdown 富文本展示 | 🟢 低 |
| 高亮库（highlight.js） | 笔记里的英文片段高亮 | 🟢 低 |
| 导出 PDF / Word | 把笔记本导出 | 🟡 中 |
| Anki 卡片导出（.apkg） | 给真心想刷的同学加分项 | 🟡 中 |
| 语音输入 / TTS 听单词 | 配合英语场景 | 🟡 中 |
| **Canvas / Three.js** | 词汇关系图等可视化 | 🔴 **本项目不做**（继承 WordSoul 纪律） |

---

## 不用的（避坑清单）

| 不用 | 为什么 |
|------|--------|
| ❌ React / Svelte / Solid | ZLS 选定 Vue3 |
| ❌ TypeScript | 第一遍 vibecoding 不上 TS |
| ❌ Webpack / Rollup 手配 | 用 Vite 默认配置 |
| ❌ Sass / Less | Tailwind 够用 |
| ❌ pnpm / yarn | 用 npm |
| ❌ Docker | 后端部署直接用 Railway/Render |
| ❌ TypeScript / ESLint / Prettier 复杂配置 | 同上原则 |
| ❌ 单元测试框架 | vibecoding 第一遍不写单测，靠 ZTX 浏览器肉测 |
| ❌ Vector DB / RAG（如 pgvector / Chroma） | 后期再说，第一版不需要语义检索 |
