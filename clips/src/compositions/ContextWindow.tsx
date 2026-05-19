import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const COLOR = {
  bg: '#ffffff',
  board: '#f4b400',        // 黄：白板边框（呼应 ApiCall 的 API 黄）
  boardFill: '#fffbea',    // 黄：白板内部（淡）
  noteOld: '#bcbcbc',      // 灰：旧便签（即将被擦）
  noteMid: '#4a90c2',      // 蓝：中段便签
  noteNew: '#1f4e79',      // 深蓝：最新便签
  noteHot: '#0d9488',      // 青：刚被写上的便签
  eraser: '#9333ea',       // 紫：橡皮（呼应 ApiCall 的 response 紫）
  label: '#222222',
  warn: '#dc2626',         // 红：超出警告
};

const FONT = "'PingFang SC', 'Noto Sans CJK SC', 'Microsoft YaHei', system-ui, sans-serif";

// 白板尺寸 / 位置
const BOARD = {
  x: 360,
  y: 320,
  w: 1200,
  h: 560,
};

// 一张便签
const NOTE_W = 220;
const NOTE_H = 130;
const NOTE_GAP_X = 30;
const NOTE_GAP_Y = 30;
// 白板能装 4 列 × 3 行 = 12 张（容量）
const COLS = 4;
const ROWS = 3;
const CAPACITY = COLS * ROWS;

// 把一个 index 映射到白板上的坐标（按行优先填充）
const noteSlot = (i: number) => {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  return {
    x: BOARD.x + 40 + col * (NOTE_W + NOTE_GAP_X),
    y: BOARD.y + 40 + row * (NOTE_H + NOTE_GAP_Y),
  };
};

type NoteState = {
  text: string;
  bornFrame: number;     // 这条便签在第几帧被写上
  erasedFrame?: number;  // 这条便签在第几帧被擦掉（如果有）
};

// 脚本：18 条便签依次写上，到第 12 条时白板满，之后每写新的就擦最旧的
// 时间轴（450 帧 = 15s @ 30fps）：
//   0-30:   标题+白板出现
//   30-280: 12 张便签依次写上（约每 20 帧一张）→ 白板填满
//   280-310: "满了" 警告闪一下
//   310-380: 第 13、14 张写上 → 老的两张被擦
//   380-450: hold + 收尾文字
const NOTES: NoteState[] = [
  { text: '你好',              bornFrame: 30  },
  { text: '我叫周同学',         bornFrame: 50  },
  { text: '我学英语',           bornFrame: 70  },
  { text: '想学AI',            bornFrame: 90  },
  { text: '帮我列计划',         bornFrame: 110 },
  { text: '先学基础',           bornFrame: 130 },
  { text: '每天1小时',          bornFrame: 150 },
  { text: '推荐工具',           bornFrame: 170 },
  { text: 'Codex是什么',        bornFrame: 190 },
  { text: '怎么提问',           bornFrame: 210 },
  { text: '举个例子',           bornFrame: 230 },
  { text: '再举一个',           bornFrame: 250, erasedFrame: 330 }, // 第12条，后被擦
  // 第 12 张写完时白板满
  { text: '上周说的工具？',     bornFrame: 310, erasedFrame: 380 }, // 第13张，新写入；老的"你好"被擦
  { text: '...想不起来了',      bornFrame: 350 }, // 第14张
];

// 第 13、14 张写入时，要擦掉最旧的两张："你好"(idx 0) 和 "我叫周同学"(idx 1)
NOTES[0].erasedFrame = 310;
NOTES[1].erasedFrame = 350;

const StickyNote: React.FC<{
  slotIndex: number;
  text: string;
  bornFrame: number;
  erasedFrame?: number;
  frame: number;
  fps: number;
}> = ({ slotIndex, text, bornFrame, erasedFrame, frame, fps }) => {
  // 出生动画
  const appear = spring({
    frame: frame - bornFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  if (appear < 0.01) return null;

  // 擦除动画（如果被擦了）
  let eraseProgress = 0;
  if (erasedFrame !== undefined && frame >= erasedFrame) {
    eraseProgress = interpolate(frame, [erasedFrame, erasedFrame + 25], [0, 1], {
      extrapolateRight: 'clamp',
    });
  }

  const slot = noteSlot(slotIndex);

  // 颜色按"新旧"渐变：刚写上=青绿色，停留后变蓝，再变深蓝，将被擦时变灰
  let bg = COLOR.noteHot;
  const age = frame - bornFrame;
  if (age > 60) bg = COLOR.noteMid;
  if (age > 140) bg = COLOR.noteNew;
  if (erasedFrame !== undefined && frame >= erasedFrame - 20) bg = COLOR.noteOld;

  const scale = appear * (1 - eraseProgress * 0.4);
  const opacity = appear * (1 - eraseProgress);
  const rotate = eraseProgress * -12;

  return (
    <div
      style={{
        position: 'absolute',
        left: slot.x,
        top: slot.y,
        width: NOTE_W,
        height: NOTE_H,
        background: bg,
        borderRadius: 8,
        boxShadow: '4px 6px 0 rgba(0,0,0,0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontSize: 30,
        fontWeight: 600,
        fontFamily: FONT,
        textAlign: 'center',
        padding: 12,
        boxSizing: 'border-box',
        transform: `scale(${scale}) rotate(${rotate}deg)`,
        transformOrigin: 'top left',
        opacity,
        transition: 'background 0.3s',
      }}
    >
      {text}
    </div>
  );
};

export const ContextWindow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 标题
  const titleAppear = spring({ frame: frame - 0, fps, config: { damping: 14 } });

  // 白板出现
  const boardAppear = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  // "满了" 警告：280-310 闪烁
  const fullWarn = interpolate(frame, [280, 290, 300, 310], [0, 1, 0, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 橡皮：在 310 和 350 时出现，分别擦 idx 0 和 idx 1
  // 橡皮位置 = 被擦那张便签的位置
  const eraser1Active = frame >= 305 && frame <= 335;
  const eraser2Active = frame >= 345 && frame <= 375;
  const eraser1Slot = noteSlot(0);
  const eraser2Slot = noteSlot(1);

  // 收尾文字
  const captionAppear = spring({ frame: frame - 390, fps, config: { damping: 14 } });

  // 统计当前白板上还活着的便签数 → 顶部计数器
  const aliveCount = NOTES.filter(
    (n) => frame >= n.bornFrame && (n.erasedFrame === undefined || frame < n.erasedFrame),
  ).length;

  const counterColor = aliveCount >= CAPACITY ? COLOR.warn : COLOR.label;

  return (
    <AbsoluteFill style={{ background: COLOR.bg, fontFamily: FONT }}>
      {/* Heading */}
      <div
        style={{
          position: 'absolute',
          top: 80,
          left: 0,
          width: 1920,
          textAlign: 'center',
          color: COLOR.label,
          fontSize: 64,
          fontWeight: 600,
          opacity: titleAppear,
        }}
      >
        AI 的"上下文窗口"是什么？
      </div>
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 0,
          width: 1920,
          textAlign: 'center',
          color: '#888',
          fontSize: 36,
          opacity: titleAppear,
        }}
      >
        就像一块写满便签的白板——写满了，老的就被擦掉
      </div>

      {/* 容量计数器 */}
      <div
        style={{
          position: 'absolute',
          top: 250,
          right: 360,
          color: counterColor,
          fontSize: 36,
          fontWeight: 600,
          opacity: boardAppear,
        }}
      >
        白板容量：{aliveCount} / {CAPACITY}
      </div>

      {/* 白板边框 */}
      <div
        style={{
          position: 'absolute',
          left: BOARD.x,
          top: BOARD.y,
          width: BOARD.w,
          height: BOARD.h,
          background: COLOR.boardFill,
          border: `8px solid ${COLOR.board}`,
          borderRadius: 16,
          boxShadow: '0 12px 30px rgba(0,0,0,0.08)',
          opacity: boardAppear,
          transform: `scale(${0.95 + 0.05 * boardAppear})`,
          transformOrigin: 'center center',
        }}
      />

      {/* 白板标签 */}
      <div
        style={{
          position: 'absolute',
          left: BOARD.x,
          top: BOARD.y - 60,
          width: BOARD.w,
          textAlign: 'center',
          color: COLOR.board,
          fontSize: 32,
          fontWeight: 600,
          opacity: boardAppear,
        }}
      >
        模型当前能"看到"的白板（上下文窗口）
      </div>

      {/* 便签 —— 注意 slotIndex 需要根据"哪些还活着 + 被擦的腾出位置后新的填进来"重新映射 */}
      {/* 简化：前 12 张便签按出生顺序放到 slot 0-11；第 13 张去 slot 0（替代被擦的"你好"）；第 14 张去 slot 1 */}
      {NOTES.map((note, i) => {
        let slotIndex = i;
        if (i === 12) slotIndex = 0;
        if (i === 13) slotIndex = 1;
        return (
          <StickyNote
            key={i}
            slotIndex={slotIndex}
            text={note.text}
            bornFrame={note.bornFrame}
            erasedFrame={note.erasedFrame}
            frame={frame}
            fps={fps}
          />
        );
      })}

      {/* 满了警告 */}
      <div
        style={{
          position: 'absolute',
          top: BOARD.y + BOARD.h + 30,
          left: 0,
          width: 1920,
          textAlign: 'center',
          color: COLOR.warn,
          fontSize: 44,
          fontWeight: 700,
          opacity: fullWarn,
        }}
      >
        白板写满了！
      </div>

      {/* 橡皮 1：擦 "你好" */}
      {eraser1Active && (
        <Eraser
          x={eraser1Slot.x + NOTE_W / 2}
          y={eraser1Slot.y + NOTE_H / 2}
          frame={frame}
          startFrame={305}
        />
      )}
      {/* 橡皮 2：擦 "我叫周同学" */}
      {eraser2Active && (
        <Eraser
          x={eraser2Slot.x + NOTE_W / 2}
          y={eraser2Slot.y + NOTE_H / 2}
          frame={frame}
          startFrame={345}
        />
      )}

      {/* 收尾文字 */}
      <div
        style={{
          position: 'absolute',
          bottom: 100,
          left: 0,
          width: 1920,
          textAlign: 'center',
          color: COLOR.label,
          fontSize: 40,
          fontWeight: 600,
          opacity: captionAppear,
        }}
      >
        所以——重要的事，要写在白板还没满之前
      </div>
    </AbsoluteFill>
  );
};

const Eraser: React.FC<{ x: number; y: number; frame: number; startFrame: number }> = ({
  x,
  y,
  frame,
  startFrame,
}) => {
  // 橡皮从右上方滑入，停在便签上方擦一下
  const t = (frame - startFrame) / 30;
  const slideIn = interpolate(t, [0, 0.4], [-200, 0], { extrapolateRight: 'clamp' });
  const wiggle = Math.sin((frame - startFrame) * 0.6) * 8;
  const opacity = interpolate(t, [0, 0.1, 0.8, 1], [0, 1, 1, 0]);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - 70 + slideIn,
        top: y - 35 + wiggle,
        width: 140,
        height: 70,
        background: COLOR.eraser,
        borderRadius: 12,
        boxShadow: `0 0 30px ${COLOR.eraser}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontSize: 28,
        fontWeight: 600,
        fontFamily: FONT,
        opacity,
        transform: 'rotate(-12deg)',
      }}
    >
      擦
    </div>
  );
};
