# WordSoul Mini — ZTX vibecoding 练手项目

> **⏸ 项目状态：暂停（2026-05-22 起）**
>
> ZTX 在与导师讨论中冒出了真实痛点驱动的题目（潦草英语笔记自动整理），
> 按 [feedback_ztx_picks_topics] 纪律切换为新主项目 [`english-notes`](../english-notes/README.md)。
>
> **本项目档案保留**：路线、技术栈、W0-setup 都没动，作为"我们曾经规划到这里"的存档。
> **恢复条件**：english-notes 主项目跑通 + ZTX 仍对 WordSoul 主题有兴趣。否则永久归档为"练手题模板"，未来可给其他学员复用。
>
> **通用方法论 / 概念讲义已移到 [`../_shared/`](../_shared/)**——下方文档链接可能已失效，恢复项目时需统一修复路径。

---

> 一个把英语单词变成"剧情世界元素"的学习小工具。
> **真实目标不是做产品，是带 ZTX 系统体验一次 vibecoding 完整流程。**

---

## 项目定位

- **学员**：ZTX（大一英语专业，零实操基础，刚从入门课 Phase 0 出来）
- **教学目标**：通过 11 周的渐进式开发，让 ZTX 从"完全不会动手"到"能独立用 AI 协同开发一个全栈小项目"
- **教学金线**：手写代码 → 数据驱动 → 伪 AI 生成 → 真 AI 自主组织内容
- **预期产出**：一个上线的、能调真 LLM 的英语词汇学习小工具，作为她的第一个 vibecoding 作品

---

## 路线图（11 周版）

| 周 | 主题 | milestone | 新增工具 / 概念 |
|----|------|----------|---------|
| **W0-A** | 概念启蒙 + vanilla HTML 单页 | 一个 `.html` 文件浏览器双击能打开 | HTML/CSS/JS 角色分工、库 vs 框架 vs 工具链 |
| **W0-B** | Vue3 + Vite 环境 + 首页迁移 | `npm run dev` 跑通同一页面 | Node、npm、Vite、组件、Chrome DevTools 基础 |
| W1 | WordSoul 首页（深色主题 + Tailwind） | 设计感首页 | Tailwind、样式系统 |
| W2 | 单词卡片 UI + 翻卡（mock 数据） | 卡片能翻、能切换 | 组件复用、props |
| W3 | localStorage + Pinia | 关掉浏览器数据还在 | 状态管理、本地存储、Application 面板 |
| W4 | 调外部词典 API | 联网取释义 | fetch、API key、Network 面板 |
| W5 | Vue Router + GitHub Pages | URL 别人能访问 | 路由、git push、部署、本地 vs 线上 |
| W6 | 伪 AI `generateSoul()`（模板） | 单词自动获得"灵魂属性" | 函数设计、Prompt 雏形 |
| W7 | Express 后端起步 | 前后端联调 | Node 后端、REST API |
| W8 | SQLite 数据持久化 | 真数据库 | SQL、CRUD |
| W9 | 真 AI 接入（LLM API） | 真 LLM 生成 WordSoul / 剧情 | LLM API、Prompt 工程 |

**剧情系统 / 词汇地图等富功能** 不作为独立周，作为 W2-W9 内的"如果有时间可以加"特性，不让 milestone 依赖它们。

---

## 核心纪律（class-copilot 和 ZLS 都要守）

1. **不抢拍**：milestone 没过当周三问检查就留一周补，不推下一周（见 [teaching-method.md](teaching-method.md)）
2. **不教深**：见 [teaching-method.md](teaching-method.md) "vibecoding 深浅度判别公式"
3. **不替拟**：ZTX 现在没题目想法，跟着 WordSoul 走；她一旦冒出"我想做 XX"，立即切换主导权
4. **不放飞 Canvas / Three.js**：进 [tech-stack.md](tech-stack.md) 后期点缀池，不进核心路径
5. **每周末三问检查**（见 [teaching-method.md](teaching-method.md)），不过就重做这周
6. **A 轨 / B 轨双线**：B 轨（WordSoul 主线）走周末；A 轨（工具体检支线）走工作日晚，每周覆盖下周末要用到的工具

---

## 配套文档

| 文档 | 用途 |
|------|------|
| [tech-stack.md](tech-stack.md) | 技术栈选择 + 引入时序 + 避坑清单 |
| [teaching-method.md](teaching-method.md) | vibecoding 教学深浅度方法论 + 每周三问 |
| [weeks/](weeks/) | 每周任务下发模板（含 Codex 提示词、ZTX 步骤、检查问题） |
| [concepts/](concepts/) | 给 ZTX 看的概念小讲义（HTML→框架、DevTools 等） |
| [feedback-log.md](feedback-log.md) | 本地反馈速查副本（飞书"卡点&素材日志"是主战场） |

---

## 项目状态

- **2026-05-22**：项目骨架建立。下一步：写 `concepts/01-html-to-framework.md` 讲义 + 起草 `weeks/W0-setup.md` 任务下发模板。
- **当前周次**：未启动（W0-A 起跑前需要 ZLS 审完所有文档）
