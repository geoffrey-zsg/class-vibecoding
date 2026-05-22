# English Notes — ZTX 当前主项目

> 一个用 LLM 自动整理潦草英语笔记 + 英语日记的工具。
> **核心定位**：不是练手题，是 ZTX 真实生产力工具。

---

## 项目背景（这次不是 ZLS 设计的题）

ZTX 当前学英语的方式：
1. 看英语动画片**泛听**（不开字幕），听到耳熟但记不清的表达就**潦草记下来**（拼写可能错）
2. 听到不知道意思的，根据语境用**中文标注猜测**
3. 写**英语日记**，不会的单词用中文代替
4. 把潦草笔记 / 日记**粘给 GPT**，让 GPT 纠错 + 整理 + 教她从中学什么
5. **痛点**：GPT 回答很啰嗦、格式不固定、记不住她的偏好

→ **她想做的工具**：自动接管这个流程，给她生成她想要的格式的整理笔记。

→ **关键差异化 vs GPT**：GPT 没法长期记住她偏好；自己的工具可以把 prompt 永久固化下来，定制成"她专属的整理风格"。

---

## 教学目标（保留 [WordSoul Mini] 原版）

通过 11 周渐进式开发，让 ZTX 从"完全不会动手"到"能独立用 AI 协同开发一个全栈小项目"。

**教学金线**：手写代码 → 数据驱动 → 真 LLM 接入 → Prompt 工程 → 多模型协同

相较 WordSoul Mini 路线的关键改动：
- **W4 提前真调 LLM API**（不再先做"伪 AI"），因为产品价值就在 LLM
- **W6 改为 Prompt 模板系统**（不再做伪 AI 模板），更贴合实际产品需求
- **W7 后端的目的是保护 API key**（不再是抽象的"加新功能"），有真实工程动机
- **W9 改为多模型对比**（Claude / GPT / DeepSeek），给她真实选型体验

---

## 路线图（11 周版）

| 周 | 主题 | milestone | 新增工具 / 概念 |
|----|------|----------|---------|
| **W0-A** | 概念启蒙 + vanilla HTML 单页 | 一个 `.html` 文件浏览器双击能打开，展示"潦草输入 vs 整理后"对照 | HTML/CSS/JS 角色分工、库 vs 框架 vs 工具链 |
| **W0-B** | Vue3 + Vite 环境 + 首页迁移 | `npm run dev` 跑通同一页面 | Node、npm、Vite、组件、Chrome DevTools 基础 |
| W1 | 笔记列表 UI + Tailwind | 能展示多条笔记的页面 | Tailwind、列表渲染、卡片组件 |
| W2 | 笔记输入框（粘贴潦草笔记）+ mock 整理 | 粘贴文本能"假装整理"显示 | 表单输入、props/emit、组件通信 |
| W3 | localStorage + Pinia | 历史笔记保存，关掉浏览器还在 | 状态管理、本地存储、Application 面板 |
| W4 | **真调 LLM API** 整理笔记 | 真的用 GPT / Claude 整理潦草笔记 | API key 管理、fetch、Network 面板、Prompt 雏形 |
| W5 | Vue Router + GitHub Pages 上线 | 自己天天用的工具有 URL | 路由、git push、部署、**API key 安全** |
| W6 | Prompt 模板系统 + 版本管理 | 多种整理风格可切换（Anki 格式 / 场景分类 / 语块清单） | Prompt 工程深化、模板抽象、UI 状态切换 |
| W7 | Express 后端起步（保护 API key） | 前端不再直接握 API key，通过自己后端调 LLM | Node 后端、REST API、密钥服务端管理 |
| W8 | SQLite 数据持久化 | 笔记从浏览器搬到后端数据库 | SQL、CRUD、本地 vs 服务端存储 |
| W9 | 多模型对比 + 优化 | 同一条笔记给不同 LLM 整理，对比效果 | 不同 LLM 对比、prompt tuning、模型选型 |

**剧情系统 / 词汇地图等富功能**（来自前 WordSoul 路线）不在本项目范围内。

---

## 双轨节奏（沿用）

- **B 轨主线**（周末）：english-notes 项目推进，每周一个 milestone
- **A 轨支线**（工作日晚）：工具体检小任务，覆盖下周末要用到的工具

---

## 核心纪律（class-copilot 和 ZLS 都要守）

1. **不抢拍**：milestone 没过当周三问检查就留一周补，不推下一周（见 [`../_shared/teaching-method.md`](../_shared/teaching-method.md)）
2. **不教深**：见 [`../_shared/teaching-method.md`](../_shared/teaching-method.md) "vibecoding 深浅度判别公式"
3. **不预先排定 W1+ 任务模板**：等上周跑完真实反馈再起下周
4. **API key 严格保护**：W4-W6 前端阶段 key 只放本地 `.env`，**绝对不能 commit 进 git**（专门加 `.gitignore`）。W7 起搬到后端
5. **每周末三问检查**（见 [`../_shared/teaching-method.md`](../_shared/teaching-method.md)），不过就重做这周
6. **产品价值优先于完美**：W4-W5 ZTX 应该开始**真用这个工具**整理她的真实笔记。不好用就改 prompt，比追求技术细节更重要
7. **她拟的题，她负责改方向**：未来她对工具有新想法（"我想要个 XX 功能"），让 class-copilot 评估难度后由 ZLS 拍板

---

## 配套文档

| 文档 | 用途 |
|------|------|
| [tech-stack.md](tech-stack.md) | 技术栈选择 + 引入时序 + 避坑清单 |
| [`../_shared/teaching-method.md`](../_shared/teaching-method.md) | **共享层**：vibecoding 教学深浅度方法论 + 每周三问 |
| [`../_shared/concepts/`](../_shared/concepts/) | **共享层**：给 ZTX 看的概念讲义（HTML→框架、DevTools） |
| [weeks/](weeks/) | 每周任务下发模板 |
| [feedback-log.md](feedback-log.md) | 本地反馈速查副本（飞书"卡点&素材日志"是主战场） |

---

## 项目状态

- **2026-05-22**：项目骨架建立（从 WordSoul Mini 切换而来）。下一步：ZLS 审完 README + tech-stack + W0-setup 后决定启动时机。
- **当前周次**：未启动（等 ZLS 审稿）
