import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Pause, Play, Terminal } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives';

type PacketKind = 'kafka' | 'http' | 'sync';

interface PipelineNode {
  id: string;
  label: string;
  sublabel: string;
  summary: string;
  stack: string[];
  payload: Record<string, string | number | boolean>;
}

interface PipelineEdge {
  id: string;
  from: number; // node index 0..5
  to: number; // node index 0..5
  kind: PacketKind;
  waypoints: [number, number][]; // SVG coords in 400x252 viewBox
  duration: number;
  delay: number;
}

interface PipelineScenario {
  id: string;
  tab: string;
  title: string;
  protocol: string;
  defaultNode: number;
  nodes: [
    PipelineNode,
    PipelineNode,
    PipelineNode,
    PipelineNode,
    PipelineNode,
    PipelineNode,
  ];
  edges: PipelineEdge[];
}

/*
 * Grid coordinate system (viewBox="0 0 400 252" on sm+ 2x3 grid):
 *   Col 0 cards: x = 0..182 (center 91, right edge 182)
 *   Col 1 cards: x = 218..400 (center 309, left edge 218)
 *   Row 0 cards: y = 0..64 (center 32, bottom 64)
 *   Row 1 cards: y = 94..158 (top 94, center 126, bottom 158)
 *   Row 2 cards: y = 188..252 (top 188, center 220)
 *   Horizontal gutters: y = 79 and y = 173
 *   Vertical gutter: x = 200
 */

const SCENARIOS: PipelineScenario[] = [
  {
    id: 'uplb-cls',
    tab: 'UPLB CLS',
    title: 'UPLB · Centralized Logging Topology',
    protocol: 'KAFKA-LOGGER · HOT DB · COLD STORAGE',
    defaultNode: 4,
    nodes: [
      {
        id: 'uplb-services',
        label: 'UPLB Services',
        sublabel: 'CFNR · HRIS · Apps',
        summary:
          'Institutional Laravel & enterprise applications emitting approval, FSR, auth, and system audit events.',
        stack: ['CFNR Legacy', 'Laravel', 'Filament'],
        payload: {
          service: 'cfnr-legacy',
          event: 'fsr.computed',
          actor_id: 'emp_2041',
          level: 'info',
        },
      },
      {
        id: 'kafka-logger',
        label: 'kafka-logger',
        sublabel: 'Payload Builder SDK',
        summary:
          'Dedicated SDK package normalizing every producer payload into validated UPLB CLS event envelopes.',
        stack: ['kafka-logger', 'PHP SDK', 'JSON Schema'],
        payload: {
          sdk: 'mimon/kafka-logger',
          schema: 'cls.v1',
          validated: true,
          topic: 'uplb.central.logs',
        },
      },
      {
        id: 'kafka-broker',
        label: 'Kafka Broker',
        sublabel: 'Partitioned Event Bus',
        summary:
          'Fault-tolerant Apache Kafka cluster routing structured log topics to hot ingestors and cold archival sinks.',
        stack: ['Apache Kafka', 'Docker', 'Topics'],
        payload: {
          topic: 'uplb.central.logs',
          partitions: 3,
          ack: 'all',
          hot_window_days: 30,
        },
      },
      {
        id: 'cls-ingestor',
        label: 'CLS Ingestor',
        sublabel: '21K+ Indexed Logs',
        summary:
          'Consumes active event streams into indexed PostgreSQL storage with micro-batching and partitioning across 21,000+ live logs.',
        stack: ['UPLB CLS', 'PostgreSQL', 'Laravel'],
        payload: {
          tier: 'hot_storage',
          logs_ingested: '21,000+',
          partitioned: true,
          latency_ms: 6.4,
        },
      },
      {
        id: 'cold-storage',
        label: 'Cold Storage',
        sublabel: 'Long-Term Archive',
        summary:
          'Immutable compressed archival tier storing aged audit logs and compliance snapshots for multi-year retention.',
        stack: ['RustFS / S3', 'Archive', 'Parquet / Gzip'],
        payload: {
          tier: 'cold_storage',
          bucket: 'uplb-cls-archive',
          compression: 'gzip',
          retention_years: 5,
        },
      },
      {
        id: 'dlq-alerts',
        label: 'DLQ & Retry',
        sublabel: 'Anomaly & Replay',
        summary:
          'Captures failed ingestions, schema mismatches, and archive checksum errors for deterministic replay.',
        stack: ['Kafka DLQ', 'Retry Queue', 'Telemetry'],
        payload: {
          topic: 'uplb.central.dlq',
          retries: 0,
          replay_ready: true,
          healthy: true,
        },
      },
    ],
    edges: [
      // 01 -> 02 (UPLB Services -> kafka-logger SDK)
      {
        id: 'cls-e1',
        from: 0,
        to: 1,
        kind: 'http',
        waypoints: [
          [182, 32],
          [218, 32],
        ],
        duration: 1.15,
        delay: 0,
      },
      // 01 -> 03 (Direct telemetry stream -> Kafka Broker)
      {
        id: 'cls-e2',
        from: 0,
        to: 2,
        kind: 'http',
        waypoints: [
          [75, 64],
          [75, 94],
        ],
        duration: 1.35,
        delay: 0.25,
      },
      // 02 -> 03 (kafka-logger SDK -> Kafka Broker via top gutter)
      {
        id: 'cls-e3',
        from: 1,
        to: 2,
        kind: 'kafka',
        waypoints: [
          [309, 64],
          [309, 79],
          [115, 79],
          [115, 94],
        ],
        duration: 1.95,
        delay: 0.4,
      },
      // 03 -> 04 (Kafka Broker -> CLS Ingestor Hot DB)
      {
        id: 'cls-e4',
        from: 2,
        to: 3,
        kind: 'kafka',
        waypoints: [
          [182, 126],
          [218, 126],
        ],
        duration: 1.15,
        delay: 0.7,
      },
      // 03 -> 05 (Kafka Broker -> Cold Storage direct archival sink)
      {
        id: 'cls-e5',
        from: 2,
        to: 4,
        kind: 'kafka',
        waypoints: [
          [75, 158],
          [75, 188],
        ],
        duration: 1.45,
        delay: 0.9,
      },
      // 04 -> 05 (CLS Ingestor Hot DB -> Cold Storage lifecycle rollover via lower gutter)
      {
        id: 'cls-e6',
        from: 3,
        to: 4,
        kind: 'sync',
        waypoints: [
          [285, 158],
          [285, 173],
          [115, 173],
          [115, 188],
        ],
        duration: 2.05,
        delay: 1.1,
      },
      // 04 -> 06 (CLS Ingestor -> DLQ & Retry)
      {
        id: 'cls-e7',
        from: 3,
        to: 5,
        kind: 'sync',
        waypoints: [
          [325, 158],
          [325, 188],
        ],
        duration: 1.45,
        delay: 1.35,
      },
      // 05 -> 06 (Cold Storage checksum/verification fallback -> DLQ & Retry)
      {
        id: 'cls-e8',
        from: 4,
        to: 5,
        kind: 'sync',
        waypoints: [
          [182, 220],
          [218, 220],
        ],
        duration: 1.3,
        delay: 1.65,
      },
    ],
  },
  {
    id: 'cfnr',
    tab: 'CFNR Legacy',
    title: 'UPLB · Event-Driven MIS Pipeline',
    protocol: 'FILAMENT · KAFKA · FSR · PGSQL',
    defaultNode: 2,
    nodes: [
      {
        id: 'submit',
        label: 'Approval Path',
        sublabel: 'Contributors & Units',
        summary:
          'Raw faculty submissions routed through multi-stage contributor and committee approval queues.',
        stack: ['Laravel', 'Filament', 'RBAC'],
        payload: {
          module: 'cfnr.submission',
          stage: 'committee_review',
          verified: true,
        },
      },
      {
        id: 'personnel',
        label: 'Kafka Sync',
        sublabel: 'Personnel & Units',
        summary:
          'Filtered Kafka retrievals synchronizing UPLB personnel, appointments, and unit hierarchies.',
        stack: ['Apache Kafka', 'Consumer', 'JSON'],
        payload: {
          topic: 'uplb.personnel.units',
          filter: 'college=CFNR',
          synced: true,
        },
      },
      {
        id: 'core',
        label: 'CFNR Core',
        sublabel: 'Document MIS Engine',
        summary:
          'Central Laravel + Filament application orchestrating documents, workflows, and permissions.',
        stack: ['Laravel', 'Filament', 'PHP'],
        payload: {
          app: 'cfnr-legacy',
          modules: 'docs|approval|fsr',
          status: 'active',
        },
      },
      {
        id: 'fsr',
        label: 'FSR Engine',
        sublabel: 'Workload Compute',
        summary:
          'Computes Faculty Service Record units across published research, course loads, and service.',
        stack: ['Service Layer', 'PostgreSQL'],
        payload: {
          record: 'FSR-2026-2S',
          research_credit: 4.0,
          course_load: 9.0,
          total_units: 13.0,
        },
      },
      {
        id: 'storage',
        label: 'PostgreSQL',
        sublabel: 'Relational Store',
        summary:
          'Normalized persistence for institutional documents, appointments, and computed FSR records.',
        stack: ['PostgreSQL', 'MySQL', 'Docker'],
        payload: {
          engine: 'postgresql-16',
          isolation: 'read_committed',
          latency_ms: 4.2,
        },
      },
      {
        id: 'audit-sdk',
        label: 'kafka-logger',
        sublabel: 'UPLB CLS Audit Sink',
        summary:
          'Emits standardized approval and FSR audit envelopes into UPLB CLS via the kafka-logger SDK.',
        stack: ['kafka-logger', 'UPLB CLS'],
        payload: {
          sdk: 'mimon/kafka-logger',
          topic: 'uplb.central.logs',
          ack: 'all',
        },
      },
    ],
    edges: [
      {
        id: 'cfnr-e1',
        from: 0,
        to: 2,
        kind: 'http',
        waypoints: [
          [91, 64],
          [91, 94],
        ],
        duration: 1.35,
        delay: 0,
      },
      {
        id: 'cfnr-e2',
        from: 1,
        to: 2,
        kind: 'kafka',
        waypoints: [
          [309, 64],
          [309, 79],
          [125, 79],
          [125, 94],
        ],
        duration: 1.9,
        delay: 0.4,
      },
      {
        id: 'cfnr-e3',
        from: 2,
        to: 3,
        kind: 'http',
        waypoints: [
          [182, 126],
          [218, 126],
        ],
        duration: 1.15,
        delay: 0.6,
      },
      {
        id: 'cfnr-e4',
        from: 2,
        to: 4,
        kind: 'sync',
        waypoints: [
          [91, 158],
          [91, 188],
        ],
        duration: 1.4,
        delay: 0.9,
      },
      {
        id: 'cfnr-e5',
        from: 3,
        to: 4,
        kind: 'sync',
        waypoints: [
          [285, 158],
          [285, 173],
          [125, 173],
          [125, 188],
        ],
        duration: 1.95,
        delay: 1.1,
      },
      {
        id: 'cfnr-e6',
        from: 3,
        to: 5,
        kind: 'kafka',
        waypoints: [
          [325, 158],
          [325, 188],
        ],
        duration: 1.35,
        delay: 1.4,
      },
    ],
  },
  {
    id: 'kiddoreads',
    tab: 'KidDoReads',
    title: 'Capstone · Literacy Architecture',
    protocol: 'FLASK · REDIS · OPENAI · MYSQL',
    defaultNode: 2,
    nodes: [
      {
        id: 'student',
        label: 'Student Client',
        sublabel: '60+ Grade 3 Users',
        summary:
          'Interactive phonemic awareness and audio-assisted reading modules for elementary classrooms.',
        stack: ['JavaScript', 'HTML5', 'CSS3'],
        payload: {
          role: 'student',
          module: 'word_audio_match',
          grade: 3,
        },
      },
      {
        id: 'teacher',
        label: 'Teacher Portal',
        sublabel: 'Assessments & Insights',
        summary:
          'Role-based dashboard for tracking class comprehension progress and querying the AI assistant.',
        stack: ['JavaScript', 'REST Client'],
        payload: {
          role: 'teacher',
          view: 'class_progress',
          students: 60,
        },
      },
      {
        id: 'flask',
        label: 'Flask API',
        sublabel: 'Python REST & RBAC',
        summary:
          'Role-based backend orchestrating assessments, educator analytics, and AI service requests.',
        stack: ['Python', 'Flask', 'REST API'],
        payload: {
          endpoint: '/api/assessments/submit',
          roles: 'student|teacher|admin',
          status: 200,
        },
      },
      {
        id: 'redis',
        label: 'Redis Cache',
        sublabel: 'Low-Latency Layer',
        summary:
          'In-memory caching for active classroom sessions, prompt responses, and audio metadata.',
        stack: ['Redis', 'DigitalOcean'],
        payload: {
          cache_hit_ratio: '94.2%',
          ttl_sec: 900,
          healthy: true,
        },
      },
      {
        id: 'ai-tts',
        label: 'OpenAI + TTS',
        sublabel: 'Chatbot & Speechgen',
        summary:
          'Pairs OpenAI teacher assistance with Speechgen.io text-to-speech pronunciation synthesis.',
        stack: ['OpenAI API', 'Speechgen.io'],
        payload: {
          provider: 'openai+speechgen',
          mode: 'pronunciation_tts',
          voice: 'child_friendly',
        },
      },
      {
        id: 'mysql',
        label: 'MySQL Prod',
        sublabel: 'DigitalOcean Store',
        summary:
          'Persistent student literacy assessments maintained across a 5-week live school deployment.',
        stack: ['MySQL', 'DigitalOcean', 'Git'],
        payload: {
          region: 'sgp1',
          uptime_weeks: 5,
          backed_up: true,
        },
      },
    ],
    edges: [
      {
        id: 'kdr-e1',
        from: 0,
        to: 2,
        kind: 'http',
        waypoints: [
          [91, 64],
          [91, 94],
        ],
        duration: 1.3,
        delay: 0,
      },
      {
        id: 'kdr-e2',
        from: 1,
        to: 2,
        kind: 'http',
        waypoints: [
          [309, 64],
          [309, 79],
          [125, 79],
          [125, 94],
        ],
        duration: 1.9,
        delay: 0.4,
      },
      {
        id: 'kdr-e3',
        from: 2,
        to: 3,
        kind: 'sync',
        waypoints: [
          [182, 126],
          [218, 126],
        ],
        duration: 1.1,
        delay: 0.55,
      },
      {
        id: 'kdr-e4',
        from: 2,
        to: 4,
        kind: 'kafka',
        waypoints: [
          [91, 158],
          [91, 188],
        ],
        duration: 1.45,
        delay: 0.85,
      },
      {
        id: 'kdr-e5',
        from: 2,
        to: 5,
        kind: 'http',
        waypoints: [
          [125, 158],
          [125, 173],
          [285, 173],
          [285, 188],
        ],
        duration: 2.0,
        delay: 1.05,
      },
      {
        id: 'kdr-e6',
        from: 3,
        to: 5,
        kind: 'sync',
        waypoints: [
          [325, 158],
          [325, 188],
        ],
        duration: 1.4,
        delay: 1.35,
      },
    ],
  },
];

function toPathD(waypoints: [number, number][]): string {
  return waypoints
    .map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'} ${x} ${y}`)
    .join(' ');
}

export default function PipelineInspector() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedNodeIdx, setSelectedNodeIdx] = useState(SCENARIOS[0].defaultNode);
  const [isPlaying, setIsPlaying] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  const scenario = SCENARIOS[scenarioIdx];
  const activeNode = scenario.nodes[selectedNodeIdx];
  const animateFlow = isPlaying && !prefersReducedMotion;

  const handleScenarioChange = (idx: number) => {
    setScenarioIdx(idx);
    setSelectedNodeIdx(SCENARIOS[idx].defaultNode);
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-hairline bg-surface">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            {animateFlow && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
            system.blueprint
          </span>
        </div>

        <div className="flex items-center gap-1">
          {SCENARIOS.map((item, idx) => {
            const active = idx === scenarioIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleScenarioChange(idx)}
                className={`relative cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  active
                    ? 'text-ink'
                    : 'text-ink-muted hover:text-ink-secondary'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pipeline-scenario-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-md border border-hairline-strong bg-elevated"
                  />
                )}
                <span className="relative z-10">{item.tab}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Multi-Path Diagram Canvas */}
      <div className="bg-blueprint-grid relative px-4 py-4 sm:px-5 sm:py-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-semibold text-ink">
              {scenario.title}
            </p>
            <p className="truncate font-mono text-[11px] text-ink-muted">
              {scenario.protocol} · Click a node to trace paths
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-hairline bg-surface/90 px-2.5 py-1 font-mono text-[11px] text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
            aria-pressed={!isPlaying}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3 text-accent" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 text-accent" />
                <span>Live</span>
              </>
            )}
          </button>
        </div>

        {/* 2x3 Multi-Path Node Graph with Interactive Edge Highlighting */}
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 400 252"
            className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
            preserveAspectRatio="none"
          >
            {scenario.edges.map((edge) => {
              const isConnected =
                edge.from === selectedNodeIdx || edge.to === selectedNodeIdx;
              const pathD = toPathD(edge.waypoints);
              const xs = edge.waypoints.map(([x]) => x);
              const ys = edge.waypoints.map(([, y]) => y);
              const opacities = edge.waypoints.map((_, idx) =>
                idx === 0 || idx === edge.waypoints.length - 1 ? 0 : 1
              );
              if (opacities.length === 2) {
                opacities.splice(1, 0, 1);
                xs.splice(1, 0, (xs[0] + xs[1]) / 2);
                ys.splice(1, 0, (ys[0] + ys[1]) / 2);
              }

              return (
                <g key={edge.id}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isConnected ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeOpacity={isConnected ? 0.65 : 0.75}
                    strokeWidth={isConnected ? 1.6 : 1.2}
                    strokeDasharray={edge.kind === 'sync' ? '2 3' : '4 3'}
                    className="transition-all duration-300"
                  />

                  {animateFlow && (
                    <motion.circle
                      r={isConnected ? 3.2 : 2.5}
                      fill={edge.kind === 'http' ? 'var(--bg-surface)' : 'var(--accent)'}
                      stroke="var(--accent)"
                      strokeWidth={edge.kind === 'http' ? 1.5 : 0}
                      initial={{ cx: xs[0], cy: ys[0], opacity: 0 }}
                      animate={{
                        cx: xs,
                        cy: ys,
                        opacity: opacities,
                      }}
                      transition={{
                        duration: edge.duration,
                        delay: edge.delay,
                        repeat: Infinity,
                        ease: 'linear',
                        repeatDelay: 0.55,
                      }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          <div className="relative z-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-x-9 sm:gap-y-[30px]">
            {scenario.nodes.map((node, idx) => {
              const selected = idx === selectedNodeIdx;
              const isNeighbor = scenario.edges.some(
                (e) =>
                  (e.from === selectedNodeIdx && e.to === idx) ||
                  (e.to === selectedNodeIdx && e.from === idx)
              );

              return (
                <button
                  key={`${scenario.id}-${node.id}`}
                  type="button"
                  onClick={() => setSelectedNodeIdx(idx)}
                  className={`group flex h-[64px] cursor-pointer items-center justify-between rounded-xl border px-3.5 text-left transition-all duration-200 ${
                    selected
                      ? 'border-accent bg-surface shadow-[0_0_0_1px_var(--accent-border)]'
                      : isNeighbor
                        ? 'border-accent-border bg-surface/95'
                        : 'border-hairline bg-surface/95 hover:border-hairline-strong'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`font-mono text-[10px] ${
                          selected || isNeighbor ? 'text-accent' : 'text-ink-muted'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="truncate font-display text-[13px] font-semibold text-ink">
                        {node.label}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate font-mono text-[10.5px] text-ink-secondary">
                      {node.sublabel}
                    </p>
                  </div>
                  <span
                    className={`ml-2 h-2 w-2 shrink-0 rounded-full transition-colors ${
                      selected
                        ? 'bg-accent'
                        : isNeighbor
                          ? 'bg-accent/50'
                          : 'bg-hairline-strong group-hover:bg-ink-muted'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimal Protocol Legend */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-hairline/70 pt-3 font-mono text-[10px] text-ink-muted">
          <div className="flex flex-wrap items-center gap-3.5">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span>Kafka stream</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full border border-accent bg-surface" />
              <span>HTTP / SDK</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-3 border-t border-dashed border-accent" />
              <span>DB / DLQ sync</span>
            </span>
          </div>
          <span>{scenario.edges.length} active paths</span>
        </div>
      </div>

      {/* Live Node Telemetry / Payload Inspector */}
      <div className="border-t border-hairline bg-elevated/55 px-4 py-3.5 sm:px-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${scenario.id}-${activeNode.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-accent" />
                <span className="font-mono text-xs font-medium text-ink">
                  inspect({activeNode.id})
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeNode.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              {activeNode.summary}
            </p>

            <pre className="mt-2.5 overflow-x-auto rounded-lg border border-hairline bg-canvas px-3 py-2 font-mono text-[11px] leading-relaxed text-ink-secondary">
              {`{`}
              {Object.entries(activeNode.payload).map(([k, v], i, arr) => (
                <span key={k} className="block pl-3">
                  <span className="text-ink-muted">&quot;{k}&quot;</span>:{' '}
                  <span
                    className={
                      typeof v === 'string' ? 'text-accent' : 'text-ink'
                    }
                  >
                    {typeof v === 'string' ? `"${v}"` : String(v)}
                  </span>
                  {i < arr.length - 1 ? ',' : ''}
                </span>
              ))}
              {`}`}
            </pre>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
