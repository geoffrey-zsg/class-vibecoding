# decks/ — HTML 课件 PPT

每个章节/知识点一个 `.html` 文件，浏览器打开即可放映。
基于 reveal.js + Mermaid，零本地依赖（CDN 引入）。

## 怎么打开看

```bash
xdg-open file:///home/zsg/workspace/class-vibecoding/decks/<name>.html
# 或直接拖入浏览器
```

## 怎么生成

ZLS 在 Claude Code 里：

```
/draft-deck 什么是前后端
/draft-deck 卡点：ZTX 搞不清 prompt 和 context 区别
```

class-copilot 会参照 `_example-what-is-api.html` 的风格生成草稿，输出到 `decks/<slug>.html`，告诉你打开链接。

## 风格基准

参看 `_example-what-is-api.html` —— 一份完整的"什么是 API"deck，作为所有 deck 的风格参考：
- 7 页左右
- 结构：封面 → 引入场景 → 类比（黄色方框）→ Mermaid 流程图 → 关键 3 点 → 常见误区（红色方框）→ 一句话总结
- 文字少，类比和图占主导
- 颜色：蓝（#1f4e79 强调）、黄（类比）、红（误区）

class-copilot 应该 fork 这个结构，不要"创造性发挥"。
