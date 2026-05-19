import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const COLOR = {
  bg: '#ffffff',
  user: '#1f4e79',
  frontend: '#4a90c2',
  api: '#f4b400',
  backend: '#333333',
  packet: '#0d9488',
  label: '#222222',
};

const FONT = "'PingFang SC', 'Noto Sans CJK SC', 'Microsoft YaHei', system-ui, sans-serif";

const BOX_SIZE = 220;
const COLS = [
  { x: 200, label: '用户', color: COLOR.user, sub: 'You' },
  { x: 720, label: '前端', color: COLOR.frontend, sub: 'App / 网页' },
  { x: 1240, label: 'API', color: COLOR.api, sub: '服务员' },
  { x: 1760, label: '后端', color: COLOR.backend, sub: '后厨' },
];
const BOX_Y = 440;

const Box: React.FC<{
  x: number;
  label: string;
  sub: string;
  color: string;
  pulse?: number;
  appear: number;
}> = ({ x, label, sub, color, pulse = 0, appear }) => {
  const scale = 1 + pulse * 0.08;
  const opacity = appear;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: x - BOX_SIZE / 2,
          top: BOX_Y,
          width: BOX_SIZE,
          height: BOX_SIZE,
          background: color,
          borderRadius: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: 56,
          fontWeight: 600,
          fontFamily: FONT,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          opacity,
          boxShadow: pulse > 0 ? `0 0 ${60 * pulse}px ${color}` : 'none',
          transition: 'box-shadow 0.1s',
        }}
      >
        {label}
      </div>
      <div
        style={{
          position: 'absolute',
          left: x - 150,
          top: BOX_Y + BOX_SIZE + 24,
          width: 300,
          textAlign: 'center',
          color: COLOR.label,
          fontSize: 32,
          fontFamily: FONT,
          opacity,
        }}
      >
        {sub}
      </div>
    </>
  );
};

const Packet: React.FC<{
  fromX: number;
  toX: number;
  progress: number;
  label: string;
  color?: string;
}> = ({ fromX, toX, progress, label, color = COLOR.packet }) => {
  const x = interpolate(progress, [0, 1], [fromX, toX]);
  const opacity = interpolate(progress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: x - 40,
          top: BOX_Y + BOX_SIZE / 2 - 40,
          width: 80,
          height: 80,
          background: color,
          borderRadius: '50%',
          opacity,
          boxShadow: `0 0 30px ${color}`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: x - 150,
          top: BOX_Y + BOX_SIZE / 2 - 110,
          width: 300,
          textAlign: 'center',
          color: color,
          fontSize: 28,
          fontWeight: 600,
          fontFamily: FONT,
          opacity,
        }}
      >
        {label}
      </div>
    </>
  );
};

export const ApiCall: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline (450 frames = 15s @ 30fps)
  // 0-30:    四个 box 依次出现
  // 30-60:   用户 box 脉冲（点击）
  // 60-150:  请求包从 用户 → 前端 → API → 后端
  // 150-210: 后端 box 脉冲（处理中）
  // 210-300: 响应包从 后端 → API → 前端 → 用户
  // 300-330: 用户 box 脉冲（收到结果）
  // 330-450: hold

  const appears = COLS.map((_, i) =>
    spring({ frame: frame - i * 8, fps, config: { damping: 12 } }),
  );

  const userClickPulse = interpolate(frame, [30, 45, 60], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const requestProgress = interpolate(frame, [60, 150], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const backendPulse = interpolate(frame, [150, 180, 210], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const responseProgress = interpolate(frame, [210, 300], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const userReceivePulse = interpolate(frame, [300, 315, 330], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Request packet x: 用户(200) → 后端(1760)
  const requestFromX = COLS[0].x;
  const requestToX = COLS[3].x;
  // Response packet x: 后端(1760) → 用户(200)
  const responseFromX = COLS[3].x;
  const responseToX = COLS[0].x;

  // Title
  const titleOpacity = spring({ frame: frame - 350, fps, config: { damping: 14 } });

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
        }}
      >
        一次 API 调用，发生了什么？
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
        }}
      >
        点单 → 后厨 → 上菜
      </div>

      {/* Boxes */}
      {COLS.map((c, i) => {
        let pulse = 0;
        if (i === 0) pulse = Math.max(userClickPulse, userReceivePulse);
        if (i === 3) pulse = backendPulse;
        return (
          <Box
            key={c.label}
            x={c.x}
            label={c.label}
            sub={c.sub}
            color={c.color}
            pulse={pulse}
            appear={appears[i]}
          />
        );
      })}

      {/* Request packet (only render when active) */}
      {frame >= 60 && frame <= 150 && (
        <Packet
          fromX={requestFromX}
          toX={requestToX}
          progress={requestProgress}
          label="请求 (request)"
          color={COLOR.packet}
        />
      )}

      {/* Response packet */}
      {frame >= 210 && frame <= 300 && (
        <Packet
          fromX={responseFromX}
          toX={responseToX}
          progress={responseProgress}
          label="响应 (response)"
          color="#9333ea"
        />
      )}

      {/* Final caption */}
      <div
        style={{
          position: 'absolute',
          bottom: 120,
          left: 0,
          width: 1920,
          textAlign: 'center',
          color: COLOR.label,
          fontSize: 44,
          fontWeight: 600,
          opacity: titleOpacity,
        }}
      >
        API 就是软件世界的"服务员"
      </div>
    </AbsoluteFill>
  );
};
