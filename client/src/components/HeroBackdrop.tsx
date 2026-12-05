import { motion, useReducedMotion } from 'framer-motion';

interface TracePath {
  id: string;
  d: string;
  waypoints: [number, number][];
  duration: number;
  delay: number;
}

const TRACES: TracePath[] = [
  {
    id: 'trace-1',
    d: 'M 520 56 H 780 V 148 H 1040 V 210 H 1240',
    waypoints: [
      [520, 56],
      [780, 56],
      [780, 148],
      [1040, 148],
      [1040, 210],
      [1240, 210],
    ],
    duration: 5.8,
    delay: 0,
  },
  {
    id: 'trace-2',
    d: 'M 640 248 H 890 V 148 H 1140 V 84 H 1260',
    waypoints: [
      [640, 248],
      [890, 248],
      [890, 148],
      [1140, 148],
      [1140, 84],
      [1260, 84],
    ],
    duration: 6.4,
    delay: 1.4,
  },
  {
    id: 'trace-3',
    d: 'M 420 356 H 720 V 272 H 980 V 356 H 1220',
    waypoints: [
      [420, 356],
      [720, 356],
      [720, 272],
      [980, 272],
      [980, 356],
      [1220, 356],
    ],
    duration: 6.8,
    delay: 2.3,
  },
  {
    id: 'trace-4',
    d: 'M 840 16 V 112 H 1010 V 296 H 1170 V 420',
    waypoints: [
      [840, 16],
      [840, 112],
      [1010, 112],
      [1010, 296],
      [1170, 296],
      [1170, 420],
    ],
    duration: 6.2,
    delay: 0.9,
  },
  {
    id: 'trace-5',
    d: 'M 1080 18 V 148 H 890 V 310 H 610',
    waypoints: [
      [1080, 18],
      [1080, 148],
      [890, 148],
      [890, 310],
      [610, 310],
    ],
    duration: 5.5,
    delay: 3.1,
  },
];

const NODES: [number, number][] = [
  [780, 56],
  [780, 148],
  [890, 148],
  [1040, 148],
  [1040, 210],
  [1140, 148],
  [980, 272],
  [720, 272],
  [890, 248],
  [1010, 296],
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

export default function HeroBackdrop() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      style={{
        maskImage:
          'radial-gradient(ellipse 85% 80% at 74% 38%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 92%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 85% 80% at 74% 38%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 92%)',
      }}
    >
      {/* Subtle architectural dot-grid base */}
      <div className="bg-blueprint-grid absolute inset-0 opacity-65" />

      {/* Orthogonal System Architecture Traces */}
      <svg
        viewBox="0 0 1280 520"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        {/* Static hairline circuit paths */}
        {TRACES.map((trace) => (
          <path
            key={trace.id}
            d={trace.d}
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
        ))}

        {/* Animated travelling Ice-Cyan light beams & signal nodes */}
        {!prefersReducedMotion &&
          TRACES.map((trace) => {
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
                  r="2.6"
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

        {/* Crisp junction dots */}
        {NODES.map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="2.5"
            fill="var(--bg-canvas)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
        ))}
      </svg>
    </div>
  );
}
