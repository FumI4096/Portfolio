import { motion, useReducedMotion } from 'framer-motion';

interface TracePath {
  id: string;
  d: string;
  waypoints: [number, number][];
  duration: number;
  delay: number;
}

const DESKTOP_TRACES: TracePath[] = [
  {
    id: 'desktop-1',
    d: 'M 720 48 H 920 V 144 H 1110 V 210 H 1270',
    waypoints: [
      [720, 48],
      [920, 48],
      [920, 144],
      [1110, 144],
      [1110, 210],
      [1270, 210],
    ],
    duration: 5.8,
    delay: 0,
  },
  {
    id: 'desktop-2',
    d: 'M 780 236 H 980 V 144 H 1170 V 78 H 1275',
    waypoints: [
      [780, 236],
      [980, 236],
      [980, 144],
      [1170, 144],
      [1170, 78],
      [1275, 78],
    ],
    duration: 6.4,
    delay: 1.4,
  },
  {
    id: 'desktop-3',
    d: 'M 690 324 H 880 V 262 H 1070 V 324 H 1260',
    waypoints: [
      [690, 324],
      [880, 324],
      [880, 262],
      [1070, 262],
      [1070, 324],
      [1260, 324],
    ],
    duration: 6.8,
    delay: 2.3,
  },
  {
    id: 'desktop-4',
    d: 'M 960 12 V 104 H 1090 V 284 H 1210 V 380',
    waypoints: [
      [960, 12],
      [960, 104],
      [1090, 104],
      [1090, 284],
      [1210, 284],
      [1210, 380],
    ],
    duration: 6.2,
    delay: 0.9,
  },
  {
    id: 'desktop-5',
    d: 'M 1140 16 V 144 H 980 V 296 H 760',
    waypoints: [
      [1140, 16],
      [1140, 144],
      [980, 144],
      [980, 296],
      [760, 296],
    ],
    duration: 5.5,
    delay: 3.1,
  },
];

const DESKTOP_NODES: [number, number][] = [
  [920, 48],
  [920, 144],
  [980, 144],
  [1110, 144],
  [1110, 210],
  [1170, 144],
  [1070, 262],
  [880, 262],
  [980, 236],
  [1090, 284],
];

const MOBILE_TRACES: TracePath[] = [
  {
    id: 'mobile-1',
    d: 'M 210 24 H 316 V 76 H 384 V 188 H 416',
    waypoints: [
      [210, 24],
      [316, 24],
      [316, 76],
      [384, 76],
      [384, 188],
      [416, 188],
    ],
    duration: 5.4,
    delay: 0,
  },
  {
    id: 'mobile-2',
    d: 'M 272 6 V 52 H 356 V 134 H 416',
    waypoints: [
      [272, 6],
      [272, 52],
      [356, 52],
      [356, 134],
      [416, 134],
    ],
    duration: 5.8,
    delay: 1.6,
  },
  {
    id: 'mobile-3',
    d: 'M 384 76 V 264 H 416',
    waypoints: [
      [384, 76],
      [384, 264],
      [416, 264],
    ],
    duration: 4.8,
    delay: 2.8,
  },
];

const MOBILE_NODES: [number, number][] = [
  [316, 24],
  [316, 76],
  [356, 52],
  [356, 134],
  [384, 76],
  [384, 188],
];

const BEAM_LEN = 0.16;
const T_ENTER = BEAM_LEN / (1 + BEAM_LEN);
const T_HEAD_END = 1 / (1 + BEAM_LEN);

function buildDotKeyframes(waypoints: [number, number][]) {
  const distances: number[] = [0];
  let total = 0;
  for (let i = 1; i < waypoints.length; i += 1) {
    const dx = waypoints[i][0] - waypoints[i - 1][0];
    const dy = waypoints[i][1] - waypoints[i - 1][1];
    total += Math.hypot(dx, dy);
    distances.push(total);
  }

  const xs = [...waypoints.map(([x]) => x), waypoints[waypoints.length - 1][0]];
  const ys = [...waypoints.map(([, y]) => y), waypoints[waypoints.length - 1][1]];
  const times = [...distances.map((d) => (d / total) * T_HEAD_END), 1];
  const opacities = [
    ...waypoints.map((_, idx) =>
      idx === 0 || idx === waypoints.length - 1 ? 0 : 0.95
    ),
    0,
  ];

  return { xs, ys, times, opacities };
}

function TraceLayer({
  traces,
  nodes,
  prefersReducedMotion,
  dotRadius,
  nodeRadius,
}: {
  traces: TracePath[];
  nodes: [number, number][];
  prefersReducedMotion: boolean | null;
  dotRadius: number;
  nodeRadius: number;
}) {
  return (
    <>
      {traces.map((trace) => (
        <path
          key={trace.id}
          d={trace.d}
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
      ))}

      {!prefersReducedMotion &&
        traces.map((trace) => {
          const { xs, ys, times, opacities } = buildDotKeyframes(
            trace.waypoints
          );

          return (
            <g key={`${trace.id}-anim`}>
              <motion.path
                d={trace.d}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathLength: [0, BEAM_LEN, BEAM_LEN, 0],
                  pathOffset: [0, 0, 1 - BEAM_LEN, 1],
                  opacity: [0, 0.6, 0.6, 0],
                }}
                transition={{
                  duration: trace.duration,
                  delay: trace.delay,
                  times: [0, T_ENTER, T_HEAD_END, 1],
                  repeat: Infinity,
                  ease: 'linear',
                  repeatDelay: 1.4,
                }}
              />
              <motion.circle
                r={dotRadius}
                fill="var(--accent)"
                initial={{ cx: xs[0], cy: ys[0], opacity: 0 }}
                animate={{ cx: xs, cy: ys, opacity: opacities }}
                transition={{
                  duration: trace.duration,
                  delay: trace.delay,
                  times,
                  repeat: Infinity,
                  ease: 'linear',
                  repeatDelay: 1.4,
                }}
              />
            </g>
          );
        })}

      {nodes.map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={nodeRadius}
          fill="var(--bg-canvas)"
          stroke="var(--border-strong)"
          strokeWidth="1.2"
        />
      ))}
    </>
  );
}

export default function HeroBackdrop() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Mobile / Small Screens: Top-right architectural traces clear of text */}
      <div
        className="absolute inset-0 sm:hidden"
        style={{
          maskImage:
            'radial-gradient(ellipse 92% 55% at 88% 12%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 92%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 92% 55% at 88% 12%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 92%)',
        }}
      >
        <div className="bg-blueprint-grid absolute inset-0 opacity-60" />
        <svg
          viewBox="0 0 420 520"
          preserveAspectRatio="xMaxYMin slice"
          className="h-full w-full"
        >
          <TraceLayer
            traces={MOBILE_TRACES}
            nodes={MOBILE_NODES}
            prefersReducedMotion={prefersReducedMotion}
            dotRadius={2.2}
            nodeRadius={2.2}
          />
        </svg>
      </div>

      {/* Tablet & Desktop: Right-anchored architectural traces */}
      <div
        className="hidden sm:block sm:absolute sm:inset-0"
        style={{
          maskImage:
            'radial-gradient(ellipse 68% 78% at 82% 38%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 58%, rgba(0,0,0,0) 94%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 68% 78% at 82% 38%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 58%, rgba(0,0,0,0) 94%)',
        }}
      >
        <div className="bg-blueprint-grid absolute inset-0 opacity-65" />
        <svg
          viewBox="0 0 1280 520"
          preserveAspectRatio="xMaxYMid slice"
          className="h-full w-full"
        >
          <TraceLayer
            traces={DESKTOP_TRACES}
            nodes={DESKTOP_NODES}
            prefersReducedMotion={prefersReducedMotion}
            dotRadius={2.6}
            nodeRadius={2.5}
          />
        </svg>
      </div>
    </div>
  );
}
