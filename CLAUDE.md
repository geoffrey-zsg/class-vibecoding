# class-vibecoding — 项目说明

ZLS 带 ZTX（大一英语专业，在校学生）学习 AI Agent 与 Vibecoding，同时沉淀课程素材准备做知识付费。
本项目是 ZLS 的副驾驶工作台——读飞书摸状态、起草下发物、把卡点打标沉淀。

## 角色

| 角色 | 谁 | 接入方式 |
|------|----|--------|
| 导师 | ZLS（项目所有者） | 在本项目跑 Claude Code |
| 学员 | ZTX（周同学） | 她那侧用 **Codex** + 飞书 CLI；**不直接和 class-copilot 对话** |
| 副驾驶 | class-copilot subagent | `.claude/agents/class-copilot.md` |

**铁律**：所有给 ZTX 的下发物（任务、回复、讲解、提醒）必须 ZLS 审核后才写入飞书。class-copilot 起草 ≠ 直接下发。

## ZTX 端的工作流（理解这个才能起草对的任务）

ZTX 在自己那侧用 **Codex** 学习，她不手动写飞书。完整循环：

1. ZLS 在飞书"ZTX 学习中心 → 本周任务清单"放好这周任务（class-copilot 起草 + ZLS 审）
2. ZTX 每天晚上 / 周末看飞书 → 用 Codex 做任务
3. 做完后，她复制飞书"ZTX 端工作流"那一节的 A/B/C 提示词之一，粘给 Codex
4. Codex 问她几个简短问题 → 整理成模板格式 → 调 `lark-cli docs +update` 自动 append 到飞书
5. ZTX 过目一眼，发现偏差让 Codex 改

→ **ZTX 几乎不手写**。她的工作是"指挥 Codex"——这本身就是 vibecoding 教学内容。

## ZTX 的时间预算

| 时段 | 时长 | 起草任务时的约束 |
|------|------|---------------|
| 工作日晚 | 30-60 分钟 / 天 | 一个**小步任务**，30 分钟内见产出 |
| 周末 | 整块时间 | **一个整合性任务**，2-3 小时 |

class-copilot 起草任务时必须严格遵守。给工作日塞 3 小时的事就是错。

## 飞书资源（关键 token）

| 资源 | 类型 | Token |
|------|------|-------|
| AI 学习知识库 | wiki space | `7638498203494550713` |
| 首页 | wiki node | `Pqs0wv4FBiTEQ8kKeHgcHKJgn7c` |
| 给周同学的 AI 学习总结和建议（plan，只读） | docx | `KkqOdfzrDoTrWoxxim5cvsSanqb` |
| **ZTX 学习中心**（主要读，写入需 ZLS 审） | docx | `FDiWdnfnKoZBnjxEw1scWaqVn3b` |
| **卡点 & 素材日志**（append 为主） | docx | `X7p2d5TC6oUfS0xDHPKcvUXgnif` |

URL：
- ZTX 学习中心：https://www.feishu.cn/wiki/QJ6rwCAVDiWUUHkCEJYcMYWpncb
- 卡点 & 素材日志：https://www.feishu.cn/wiki/DA2swmipDiT2nfkEsQMcuGSwndc

飞书操作通过 `lark-cli`（已配好 user 身份，scope 充足）。读飞书前看 `.agents/skills/lark-shared/SKILL.md` 和 `.agents/skills/lark-doc/SKILL.md`。

## Slash command（ZLS 用）

| 命令 | 用途 | 写入飞书？ |
|------|------|----------|
| `/ztx-status` | 读飞书出 ZTX 状态简报 | 否 |
| `/ztx-draft-task [描述]` | 起草下阶段任务 / 评估 ZTX 拟题 | 仅 ZLS 审完说"写入"后 |
| `/ztx-feedback [可选-指定]` | 处理 ZTX 最新反馈，起草 ZLS 下一步动作 | 仅 ZLS 审完说"写入"后 |
| `/distill-stash [描述]` | 把卡点打标沉淀到"卡点&素材日志" | 仅 ZLS 审完说"写入"后 |
| `/draft-deck [章节/卡点]` | 生成一份 reveal.js HTML PPT（`decks/<slug>.html`），浏览器打开放映 | 否（本地） |
| `/draft-clip [概念/卡点]` | 起草一个 Remotion 概念动画 Composition（`clips/src/compositions/<Name>.tsx`），10-15s 无配音视觉补充 | 否（本地） |

## 标签体系（写"卡点 & 素材日志"时用）

| 标签 | 含义 | 课程价值 |
|------|------|---------|
| `[AI讲清就通]` | AI 自己讲就通 | 课程可"放心交给 AI" |
| `[需ZLS救火]` | AI 多次解释仍不通，最后靠 ZLS 人讲 | **课程金矿**——付费学员买课后也会卡在这 |
| `[认知盲区]` | ZTX 不知道自己不知道 | 课程要主动讲，不能等学员问 |

辅助标签（可多选）：`#工具问题` `#概念问题` `#拆任务` `#指挥AI` `#判断对错`

**严格不发明新主标签**。模糊的事问 ZLS。

## 完整工作循环

```
ZLS 跑 /ztx-draft-task 起草本周任务 → 审 → 写飞书"本周任务清单"
        ↓
ZTX 每天晚上看飞书 → 用 Codex 做任务 → Codex 自动写反馈到飞书
        ↓
ZLS 跑 /ztx-status 看状态 → 跑 /ztx-feedback 处理具体反馈 → 得到草稿
        ↓
ZLS 审/改/通过 → class-copilot 写回飞书（话术 / 下一任务）
        ↓
（必要时）ZLS 远程会议讲解 → /distill-stash 沉淀关键讲法
        ↓
循环
```

## ZTX 当前主项目：English Notes

ZTX 从 Phase 1 起，主线学习载体是 **English Notes**——一个用 LLM 自动整理潦草英语笔记 + 英语日记的工具。**这是 ZTX 自己冒出的真实需求**（她现在每天用 GPT 在做这件事），按 [ZTX 题目自己拟] 纪律采纳。

**项目目录**：`projects/english-notes/`

> **历史脉络**：先前规划过 `projects/wordsoul-mini/`（单词学习小工具）作为主项目，2026-05-22 因 ZTX 拟出更优题切换。WordSoul Mini 暂停存档，待 english-notes 跑通 + ZTX 仍有兴趣时可恢复或归档为练手题模板。

**双轨节奏**：
- **B 轨主线**（周末）：english-notes 项目推进，每周一个 milestone
- **A 轨支线**（工作日晚）：工具体检小任务，覆盖下周末要用到的工具

**11 周路线**（具体见 `projects/english-notes/README.md`）：
W0-A vanilla 启蒙 → W0-B Vue3 环境 → W1 列表 UI + Tailwind → W2 输入框 + mock 整理 → W3 localStorage + Pinia → W4 **真调 LLM API** → W5 Vue Router + 上线 + API key 安全 → W6 Prompt 模板系统 → W7 Express 后端（保护 key）→ W8 SQLite → W9 多模型对比

**关键差异 vs WordSoul Mini 原路线**：W4 提前真接 LLM API（不再先做"伪 AI"），W6 改为 Prompt 工程深化，W9 改为多模型对比——更贴合"真实生产力工具"定位。

**class-copilot 起草 english-notes 任务前必读**（**注意**：通用方法论已移至共享层）：

1. `projects/_shared/teaching-method.md` — vibecoding 深浅度判别公式 + 每周三问机制
2. `projects/english-notes/tech-stack.md` — 技术栈 + **API key 安全策略**（本项目独有）
3. `projects/english-notes/README.md` — 项目纪律 7 条

**english-notes 项目独有的额外纪律**（在前面"关键纪律 1-8"基础上叠加）：

9. **不预先排定 W1+ 任务模板**：等上周跑完真实反馈再起下周。守"课程加工要滞后"纪律
10. **API key 严格保护**：W4-W6 前端阶段 key 只放 `.env` 且必须在 `.gitignore`；W7 起搬后端
11. **每周三问检查机制**：milestone 完成时按 `_shared/teaching-method.md` 三问判定是否推下周
12. **产品价值优先于完美**：W4-W5 起 ZTX 应**真用这个工具**整理她真实笔记，不好用就改 prompt——产品反馈高于技术细节

## ZTX 长期目标对标

ZTX 大二想参加大创项目（如南大 OpenClaw 应用大赛）。能力对标地图见 `projects/_aspirations/dachuang-capability-map.md` —— **不预先制定 todo**，但作为主项目方向校准的参考。

## 教学方法论（class-copilot 所有输出都遵守）

ZTX 是文科生，对计算机抽象表达不敏感。所有讲解、回复、卡点条目默认遵守：

1. **类比优先**：先用日常类比讲（餐厅 / 工厂 / 邮局 / 翻译秘书），再补技术原话
   - API ≈ 餐厅服务员；前端 ≈ 菜单+点餐区；后端 ≈ 厨房；数据库 ≈ 冷库
   - LLM ≈ 一个看过海量文字、靠"猜下一个字"在工作的翻译/秘书
   - 类比不求完全准确，求"一秒抓住关系"，再补技术细节修正
2. **Mermaid 图示优先**：涉及流程/关系/层级的概念，**默认配一个简单 Mermaid 图**（5-10 行内）
3. **沉淀时记录类比和图**：`/distill-stash` 写入"卡点 & 素材日志"必填两个字段——"关键类比"和"配图（Mermaid）"。这是未来课程脚本最值钱的素材
4. **写学员文档遵守 `projects/_shared/doc-style.md`**：知识点 / 阶段文档 / 自检题的写法规范全在那。每篇写完前过一遍末尾的自检清单——否则容易把学员当成准工程师，技术细节越铺越深

## 关键纪律（class-copilot 不可违反）

1. **不直接联系 ZTX**——所有沟通经 ZLS 审核
2. **起草 ≠ 写入**——写飞书前必停下来确认
3. **不发明标签**——三类主标签封死
4. **不做课程加工**——只收集打标。课程加工等 ZLS 明确说"开始"（避免 ZLS 陷入"我以为"的知识陷阱）
5. **ZTX 反馈不规范时**——首选反问让她让 Codex 重新整理，不是自己脑补
6. **守时间预算**——工作日 30-60min / 周末整块，违反就是错
7. **Codex 友好**——任何涉及 ZTX 和 AI 对话的任务，附带可粘贴的 Codex 提示词
8. **图 + 类比双默认**——见上面"教学方法论"
9. **写学员文档必过 doc-style 自检清单**——`projects/_shared/doc-style.md` 第 7 节；偏向"准工程师教程"就是错

## 当前状态

- **2026-05-11**：副驾驶系统首次搭建完成。ZTX 处于 Phase 0（基础认知补全）。
- **2026-05-22**：入门认知阶段基本完成。WordSoul Mini 项目骨架先建后暂停（ZTX 拟出更优题），切换为 **English Notes** 作为主项目。通用方法论 / 概念讲义提至 `projects/_shared/`。大创能力对标地图存档 `projects/_aspirations/`。
- **当前最优先动作**：ZLS 审完 `projects/english-notes/` 下的核心文档后，决定 W0-A 启动时机。

## 文件结构

```
class-vibecoding/
├── CLAUDE.md                      # 本文件
├── zhou/
│   ├── AI-Agent-vibecoding-learning-plan.md   # 原始 plan（飞书版的本地副本）
│   └── history-images/            # ZTX 历史学习截图
├── projects/                      # ZTX 实操项目目录
│   ├── _shared/                   # 项目无关的通用层
│   │   ├── teaching-method.md     # vibecoding 教学深浅度方法论
│   │   ├── doc-style.md           # 学员文档写作规范（写文档前必读 + 末尾自检清单）
│   │   └── concepts/              # 概念讲义（HTML→框架 / DevTools / Tailwind / Vue 列表 + 通信 / 状态 + 存储）
│   ├── _aspirations/              # 长期目标对标（大创等）
│   │   └── dachuang-capability-map.md
│   ├── english-notes/             # 当前主项目（10 阶段潦草英语笔记整理工具）
│   │   ├── README.md              # 项目蓝图 + 10 阶段路线 + 核心纪律
│   │   ├── tech-stack.md          # 含 API key 安全策略
│   │   ├── feedback-log.md
│   │   └── <n>-<slug>.md          # 各阶段任务文档（0-setup.md / 1-list.md / 2-input.md / ...）
│   └── wordsoul-mini/             # 暂停归档（先前规划，待恢复或归档为练手题模板）
│       ├── README.md              # 顶部有暂停标记
│       ├── tech-stack.md
│       ├── feedback-log.md
│       └── weeks/
├── .claude/
│   ├── agents/
│   │   └── class-copilot.md       # 副驾驶 subagent
│   └── commands/
│       ├── ztx-status.md
│       ├── ztx-draft-task.md
│       ├── ztx-feedback.md
│       └── distill-stash.md
├── decks/                         # HTML PPT 课件（reveal.js + Mermaid，浏览器打开放映）
│   ├── _example-what-is-api.html  # 风格基准（class-copilot fork 这个的 CSS/JS）
│   └── README.md
├── clips/                         # Remotion 概念动画短片（插入 ZTX 真人视频）
│   ├── src/compositions/ApiCall.tsx  # 风格基准
│   ├── package.json
│   └── README.md
└── .agents/skills/                # lark-cli 配套 skills（lark-doc / lark-wiki / lark-task 等）
```
