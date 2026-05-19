# clips/ — Remotion 概念动画短片

10-30 秒的概念示意动画，**插入到 ZTX 真人录制视频里**作为视觉辅助。
**不替代 ZTX 的讲解**——只升级图示（比静态 Mermaid 更生动）。

## 项目结构

```
clips/
├── package.json
├── tsconfig.json
├── remotion.config.ts
├── src/
│   ├── index.ts                 # registerRoot 入口
│   ├── Root.tsx                 # 注册所有 Composition
│   └── compositions/
│       └── ApiCall.tsx          # 示例：一次 API 调用（15s）
└── out/                         # 渲染输出（gitignored）
```

## 首次使用

```bash
cd clips
npm install
```

依赖：remotion 4.x + react 18 + typescript。Remotion 首次渲染会自动下载 bundled Chromium 和 FFmpeg。

## 预览（浏览器）

```bash
cd clips
npm run studio
```

Remotion Studio 在 http://localhost:3000 打开，可以拖动时间轴、实时改代码、看效果。

## 渲染 MP4

```bash
cd clips
npm run render -- ApiCall out/api-call.mp4
# 或预定义脚本：
npm run render:api-call
```

输出到 `out/<name>.mp4`。

## 怎么生成新短片

ZLS 在 Claude Code 里：

```
/draft-clip API 调用
/draft-clip 卡点：ZTX 搞不清 prompt 上下文窗口
```

class-copilot 会：
1. 参照 `src/compositions/ApiCall.tsx` 的风格写一个新 Composition
2. 注册到 `src/Root.tsx`
3. 加 `npm run render:<name>` 脚本
4. 让你 `npm run studio` 预览

## 风格基准（参考 ApiCall.tsx）

- **画布**：1920×1080，30fps，10-15 秒（300-450 帧）
- **配色**：与 decks 一致——蓝（用户）/ 橙黄（强调）/ 灰（背景概念）/ 绿紫（飞行的请求响应包）
- **节奏**：
  - 0-1s：元素淡入
  - 1-2s：触发动作（脉冲/高亮）
  - 2-5s：主流程动画
  - 5-7s：响应/结果
  - 最后 3-5s：停在最终状态，显示一句话总结
- **文字最少**：靠动画说话，文字只做标题/标签/收尾

## 与 ZTX 真人视频的关系

短片应该是"无声 / 仅字幕 / 仅图像"——这样 ZTX 录制时可以**配音解释自己的画面**。
不要做 TTS 配音、不要做"AI 老师"风格——视频的人声永远是 ZTX。
