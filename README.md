# class-vibecoding

ZLS 带 ZTX（大一英语专业，在校学生）学习 AI Agent 与 Vibecoding 的副驾驶工作台，同时沉淀课程素材准备做知识付费。

## 是什么

- **副驾驶**：基于 Claude Code 的 subagent + slash command —— 读飞书摸学员状态、起草下发物、把卡点打三类标签沉淀
- **课件**：HTML PPT（reveal.js + Mermaid）+ Remotion 概念动画短片
- **课程**：《AI 时代 Vibecoding 前置认知课程》16 章，持续填充中

## 目录

- `course/` — 课程正文与大纲（V2 + V2.1 增量）
- `decks/` — reveal.js HTML PPT 课件
- `clips/` — Remotion 概念动画短片（插入 ZTX 真人视频做视觉辅助）
- `zhou/` — 学员（ZTX）端学习材料与反馈
- `.claude/` — 项目级 subagent 和 slash command
- `CLAUDE.md` — 项目说明（必读）

## 角色

| 角色 | 谁 | 接入方式 |
|------|----|--------|
| 导师 | ZLS | 在本项目跑 Claude Code |
| 学员 | ZTX | 在她那侧用 Codex + 飞书 CLI |
| 副驾驶 | class-copilot subagent | Claude Code subagent |

铁律：所有给 ZTX 的下发物必须 ZLS 审核后才写入飞书。

更多见 [CLAUDE.md](CLAUDE.md)。
