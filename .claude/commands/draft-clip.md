---
description: 起草一个 Remotion 概念动画短片（10-30 秒，插入到 ZTX 真人视频里做视觉辅助）
argument-hint: [必填：概念名 / 卡点描述]
---

委派给 **class-copilot** subagent：

参数：$ARGUMENTS（要做动画的概念，例如"什么是 prompt" / "前后端关系" / 某条卡点）

**第一步：定位素材**

- 如果参数指向飞书"卡点 & 素材日志"某条卡点 → 抽出"关键类比"和"配图（Mermaid）"作为动画分镜
- 否则按概念直接起草

**第二步：写 Composition**

参照 `clips/src/compositions/ApiCall.tsx` 的风格（**严格 fork**，不要改风格）：

- 1920×1080 / 30fps / 300-450 帧（10-15 秒）
- 配色与 decks 一致：蓝（核心角色）/ 橙黄（强调）/ 灰（背景）/ 绿紫（飞行的数据/事件）
- 节奏：元素淡入 → 触发动作 → 主流程动画 → 结果停留 → 一句话总结
- **无配音**：靠动画说话，文字只做标题/标签/收尾——视频的人声永远留给 ZTX
- 文件路径：`clips/src/compositions/<PascalCaseName>.tsx`

**第三步：注册**

更新 `clips/src/Root.tsx`：加一个 `<Composition id="<Name>" ... />`，参考现有 ApiCall 注册。

**第四步：加 render 脚本**

更新 `clips/package.json` 的 `scripts`，加一行：
```
"render:<kebab-name>": "remotion render <Name> out/<kebab-name>.mp4"
```

**第五步：报告给 ZLS**

输出：
- 新文件路径
- 预览方式：`cd clips && npm run studio`（Remotion Studio 浏览器实时预览）
- 渲染方式：`npm run render:<kebab-name>`
- 这一份**仅本地预览**，不写飞书

**禁止**：
- 添加 TTS 配音、AI 旁白、自动字幕
- 复杂的 3D / 粒子 / shader 效果
- 文字超过 5 个句子总和——靠动画讲故事
- 改既有 Composition 的代码风格——只 fork，不"改进"

**风格守则**：遵守 class-copilot 的"教学方法论"——类比映射 + 简单几何图形。复杂动画 = 失败。
