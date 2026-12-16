import {
  Archive,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Database,
  Gamepad2,
  GraduationCap,
  LayoutGrid,
  LucideIcon,
  Monitor,
  PackageCheck,
  Radio,
  RefreshCw,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';

export type AudienceMode = 'plain' | 'tech';
export type TierLayout = 'pair' | 'pair-linked' | 'bus' | 'triple';
export type ConnectorShape = 'right-drop' | 'bus-fan-out-3' | 'fan-in-2' | 'split-2';

export interface HldNode {
  id: string;
  label: string;
  sublabel: string;
  icon: LucideIcon;
  plainWhat: string;
  plainImpact: string;
  flowNote: string;
  techSummary: string;
  stack: string[];
  payload: Record<string, string | number | boolean>;
}

export interface HldTier {
  layout: TierLayout;
  linkLabel?: string;
  bidirectional?: boolean;
  nodes: HldNode[];
}

export interface HldScenario {
  id: string;
  tab: string;
  title: string;
  defaultNodeId: string;
  tiers: [HldTier, HldTier, HldTier];
  connectors: [
    { shape: ConnectorShape; label: string },
    { shape: ConnectorShape; label: string },
  ];
}

export const PIPELINE_SCENARIOS: HldScenario[] = [
  {
    id: 'uplb-cls',
    tab: 'UPLB CLS',
    title: 'How UPLB Tracks 40K+ System Events',
    defaultNodeId: 'kafka-broker',
    tiers: [
      {
        layout: 'pair-linked',
        linkLabel: 'logs via',
        nodes: [
          {
            id: 'uplb-services',
            label: 'Campus Apps',
            sublabel: 'AMP · HR · CFNR',
            icon: LayoutGrid,
            plainWhat:
              'Different UPLB web systems (like HR, Asset Management, and CFNR Legacy) record everyday activity whenever users sign in, approve files, or hit errors.',
            plainImpact:
              'Every campus system reports into one shared audit trail instead of hiding logs on separate servers.',
            flowNote: 'Sends activity → Log Collector SDK',
            techSummary:
              'Distributed Laravel & Filament applications emitting domain audit events, auth hooks, and exception traces.',
            stack: ['CFNR Legacy', 'AMP', 'HR', 'Laravel'],
            payload: {
              service: 'cfnr-legacy',
              event: 'FSR_WORKLOAD_CERTIFIED',
              actor_id: 'emp_2041',
              level: 'INFO',
            },
          },
          {
            id: 'kafka-logger',
            label: 'SDK & Internal API',
            sublabel: 'kafka-logger · API Keys',
            icon: PackageCheck,
            plainWhat:
              'Laravel apps use a plug-in I built (mimon/kafka-logger), while non-Laravel campus apps connect through an internal CLS API using an official API key issued by CLS—so every app speaks the exact same format.',
            plainImpact:
              'Lets any campus system—regardless of programming language—send verified logs securely into one pipeline.',
            flowNote: 'Validates SDK & API-key requests → Sends to Message Queue',
            techSummary:
              'Published Packagist SDK (mimon/kafka-logger) plus an internal CLS HTTP ingestion API gated by CLS-issued authoritative API keys, enforcing strict CLS JSON schema contracts.',
            stack: ['mimon/kafka-logger', 'Internal REST API', 'API Key Auth', 'JSON Schema'],
            payload: {
              ingestion: 'sdk|internal_api',
              auth: 'cls_authoritative_api_key',
              schema: 'cls.v1',
              topic: 'CLS.LIVE.logs',
            },
          },
        ],
      },
      {
        layout: 'bus',
        nodes: [
          {
            id: 'kafka-broker',
            label: 'Message Queue · Apache Kafka',
            sublabel: 'Buffers spikes · zero lost activity logs',
            icon: Workflow,
            plainWhat:
              'Acts like a high-speed post office sorting belt. Even if hundreds of staff use campus apps at the exact same second, it queues every log safely without slowing down the apps.',
            plainImpact:
              'Keeps UPLB apps fast for users while guaranteeing reliable delivery to search and archival storage.',
            flowNote: 'Receives from Log Collector → Routes to Search DB, Cold Archive & Retry Net',
            techSummary:
              'Fault-tolerant Apache Kafka broker routing partitioned log topics with durable acks and micro-batch consumption.',
            stack: ['Apache Kafka', 'Docker', 'Supervisor'],
            payload: {
              topic: 'CLS.LIVE.logs',
              ack: 'all',
              micro_batch: true,
            },
          },
        ],
      },
      {
        layout: 'triple',
        nodes: [
          {
            id: 'cls-ingestor',
            label: 'Live Search DB',
            sublabel: '40K+ instant logs',
            icon: Database,
            plainWhat:
              'Stores recent campus activity logs in an organized searchable database so IT admins can troubleshoot issues or verify actions in seconds.',
            plainImpact:
              'Already powers fast lookup across 40,000+ real structured campus events.',
            flowNote: 'Receives from Message Queue → Powers Admin Dashboard',
            techSummary:
              'Micro-batched PostgreSQL ingestor using database partitioning for fast multi-filter Log Explorer queries.',
            stack: ['PostgreSQL', 'Partitioning', 'Laravel', 'Redis'],
            payload: {
              tier: 'hot_storage',
              logs_ingested: '40,000+',
              partitioned: true,
              latency_ms: 6.4,
            },
          },
          {
            id: 'cold-storage',
            label: 'Cold Archive',
            sublabel: 'Monthly RustFS',
            icon: Archive,
            plainWhat:
              'Automatically packs older monthly logs into compact, tamper-resistant archive files so UPLB keeps years of compliance history cheaply.',
            plainImpact:
              'Keeps daily search fast while preserving multi-year institutional records.',
            flowNote: 'Receives monthly rollovers → Stored in RustFS buckets',
            techSummary:
              'Scheduled monthly Parquet export module archiving aged partitions into S3-compatible RustFS object storage.',
            stack: ['RustFS / S3', 'Parquet', 'Cold Storage'],
            payload: {
              tier: 'cold_storage',
              bucket: 'uplb-cls-archive',
              format: 'parquet',
              retention_years: 5,
            },
          },
          {
            id: 'dlq-alerts',
            label: 'Retry Safety Net',
            sublabel: 'Catches failures',
            icon: ShieldCheck,
            plainWhat:
              'If a database hiccups or a message arrives damaged, this safety net catches it separately and lets engineers replay it once fixed.',
            plainImpact:
              'Ensures important audit records never silently disappear when something goes wrong.',
            flowNote: 'Catches failed deliveries → Safe replay queue',
            techSummary:
              'Dead-letter queue (DLQ) and retry pipeline capturing schema violations and transient write errors for deterministic replay.',
            stack: ['Kafka DLQ', 'Retry Queue', 'Alert Rules'],
            payload: {
              topic: 'CLS.LIVE.dlq',
              retries: 0,
              replay_ready: true,
              healthy: true,
            },
          },
        ],
      },
    ],
    connectors: [
      { shape: 'right-drop', label: 'Validated event stream' },
      { shape: 'bus-fan-out-3', label: 'Routed to search, archive & safety' },
    ],
  },
  {
    id: 'cfnr',
    tab: 'CFNR Legacy',
    title: 'How CFNR Reviews & Computes Workloads',
    defaultNodeId: 'approval-portal',
    tiers: [
      {
        layout: 'pair',
        nodes: [
          {
            id: 'faculty-staff',
            label: 'Faculty & Staff',
            sublabel: 'Submits docs & forms',
            icon: Users,
            plainWhat:
              'College of Forestry and Natural Resources contributors upload research papers, teaching loads, and official records through one guided workspace.',
            plainImpact:
              'Replaces scattered spreadsheets and manual paper handoffs with clear tracking.',
            flowNote: 'Submits records → Approval Portal',
            techSummary:
              'Role-scoped Filament Workspace supporting bronze submissions, document visibility tiers, and form filings.',
            stack: ['Laravel', 'Filament', 'Tailwind CSS'],
            payload: {
              module: 'cfnr.submission',
              stage: 'contributor_upload',
              visibility: 'college_scoped',
            },
          },
          {
            id: 'hr-sync',
            label: 'HR Directory Sync',
            sublabel: 'Auto-updated profiles',
            icon: RefreshCw,
            plainWhat:
              'Automatically pulls official UPLB personnel, offices, and appointment details so staff never have to re-type personal information.',
            plainImpact:
              'Eliminates duplicate data entry and keeps committee rosters accurate automatically.',
            flowNote: 'Streams filtered profiles → Approval Portal',
            techSummary:
              'Kafka-filtered consumer syncing UPLB personnel, appointments, and CFNR academic units.',
            stack: ['Apache Kafka', 'mimon/kafka-filter'],
            payload: {
              topic: 'HR_APP.personnel',
              filter: 'college=CFNR',
              synced: true,
            },
          },
        ],
      },
      {
        layout: 'pair-linked',
        linkLabel: 'triggers',
        nodes: [
          {
            id: 'approval-portal',
            label: 'Approval Portal',
            sublabel: 'Committee review',
            icon: ClipboardCheck,
            plainWhat:
              'Guides every submitted document step-by-step through unit heads and review committees, showing exactly who approved what and what needs revision.',
            plainImpact:
              'Gives deans and contributors live visibility into review queues without chasing emails.',
            flowNote: 'Receives submissions → Triggers Workload Calculator',
            techSummary:
              'Multi-stage raw submission approval-path workflow built with Filament actions, RBAC, and status transitions.',
            stack: ['Laravel', 'Filament', 'RBAC'],
            payload: {
              workflow: 'approval_path',
              stage: 'committee_verified',
              next: 'fsr_compute',
            },
          },
          {
            id: 'fsr-engine',
            label: 'Workload Calculator',
            sublabel: 'Computes FSR & RSR',
            icon: Calculator,
            plainWhat:
              'Automatically adds up Faculty Service Record (FSR) and REPS Service Record (RSR) workload credits from teaching, published research, and service.',
            plainImpact:
              'Cuts manual semester computation errors and produces ready-to-certify UP Form 67 records.',
            flowNote: 'Computes verified credits → Saves to Document Vault',
            techSummary:
              'Domain service engine calculating FSR/RSR workload units across courses, publications, and institutional contributions.',
            stack: ['Laravel Services', 'PostgreSQL', 'Redis'],
            payload: {
              record: 'FSR-2026-2S',
              research_units: 4.0,
              course_units: 9.0,
              total_units: 13.0,
            },
          },
        ],
      },
      {
        layout: 'pair',
        nodes: [
          {
            id: 'doc-vault',
            label: 'Document Vault',
            sublabel: 'Secure CFNR records',
            icon: Database,
            plainWhat:
              'Safely stores public, internal, and confidential college documents alongside verified service records with strict access permissions.',
            plainImpact:
              'Protects sensitive academic files while making authorized records easy to find.',
            flowNote: 'Stores approved records & files permanently',
            techSummary:
              'Normalized PostgreSQL schema with scoped document visibility levels and containerized Docker deployment.',
            stack: ['PostgreSQL', 'Docker', 'Laravel'],
            payload: {
              engine: 'postgresql-16',
              tiers: 'public|internal|confidential',
              latency_ms: 4.2,
            },
          },
          {
            id: 'cls-audit',
            label: 'Central Audit Log',
            sublabel: 'Sent to UPLB CLS',
            icon: ShieldCheck,
            plainWhat:
              'Sends an automatic tamper-proof receipt of every approval and record update straight to UPLB Centralized Logging.',
            plainImpact:
              'Provides complete accountability for every official college decision.',
            flowNote: 'Streams audit trail → UPLB CLS',
            techSummary:
              'Integrated mimon/kafka-logger producer emitting standardized approval and certification envelopes to UPLB CLS.',
            stack: ['mimon/kafka-logger', 'UPLB CLS'],
            payload: {
              sdk: 'mimon/kafka-logger',
              topic: 'CLS.LIVE.logs',
              ack: 'all',
            },
          },
        ],
      },
    ],
    connectors: [
      { shape: 'fan-in-2', label: 'Submitted & synced' },
      { shape: 'split-2', label: 'Saved & audited' },
    ],
  },
  {
    id: 'playpulse',
    tab: 'PlayPulse',
    title: 'How 90+ Campus Players Play Live Together',
    defaultNodeId: 'ws-hub',
    tiers: [
      {
        layout: 'pair',
        nodes: [
          {
            id: 'host-screen',
            label: 'Host Big Screen',
            sublabel: 'Projector & room controls',
            icon: Monitor,
            plainWhat:
              'The event host projects one main screen showing the 6-character room code, live leaderboard, countdown timers, and Polaroid selfie wall for everyone in the room.',
            plainImpact:
              'Turns any campus hall or projector into an interactive game show with Lock/Kick controls.',
            flowNote: 'Controls rounds → Live WebSocket Hub',
            techSummary:
              'React + Vite host console authenticated via Access JWT.',
            stack: ['React', 'Vite', 'TypeScript', 'JWT Auth'],
            payload: {
              role: 'host',
              room_code: 'K7M9XP',
              auth: 'jwt+httponly_refresh',
              locked: false,
            },
          },
          {
            id: 'campus-players',
            label: 'Campus Players',
            sublabel: 'Phones · zero login',
            icon: Smartphone,
            plainWhat:
              'Over 90 users across campus joined straight from their phones in seconds by entering the room code—no account sign-up or app download required.',
            plainImpact:
              'Removes onboarding friction so an entire crowd can jump into a live lobby at once.',
            flowNote: 'Sends answers, selfies & sketches → Live WebSocket Hub',
            techSummary:
              'Clients holding a persistent playerSessionToken for seamless 60-second Wi-Fi drop recovery.',
            stack: ['React', 'Tailwind CSS', 'HTML5 Canvas'],
            payload: {
              role: 'guest_player',
              active_users: '90+',
              session_grace_sec: 60,
              login_required: false,
            },
          },
        ],
      },
      {
        layout: 'bus',
        nodes: [
          {
            id: 'ws-hub',
            label: 'Live WebSocket Hub · Socket.IO',
            sublabel: 'Open 2-way channel · instant sync for 90+ users',
            icon: Radio,
            plainWhat:
              'Unlike normal websites that only update when you refresh, a WebSocket keeps a live two-way phone line open between the server and every player—so scores, drawings, and buzz-ins appear on all 90+ screens in milliseconds.',
            plainImpact:
              'Keeps everyone perfectly in sync on campus Wi-Fi without page reloads or laggy polling.',
            flowNote: 'Syncs Host & 90+ Players ↔ Game Engines, Redis Guard & Database',
            techSummary:
              'Server-authoritative Node.js + Express + Socket.IO real-time gateway behind host Nginx reverse proxy and PM2 process management.',
            stack: ['Socket.IO', 'Node.js', 'Express', 'PM2', 'Nginx'],
            payload: {
              transport: 'websocket',
              concurrent_users: '90+',
              authoritative: 'server',
              event: 'room:state_broadcast',
            },
          },
        ],
      },
      {
        layout: 'triple',
        nodes: [
          {
            id: 'game-engines',
            label: '4 Game Engines',
            sublabel: 'Quiz, Bingo, Draw, Survive',
            icon: Gamepad2,
            plainWhat:
              'Runs the rules, timers, streak bonuses, masked word hints, and elimination rounds on the server so nobody can cheat by tweaking their browser.',
            plainImpact:
              'Guarantees fair scoring and smooth turn rotation across Quiz Bee, Human Bingo, Draw Me, and Built Different.',
            flowNote: 'Computes scores & rounds → Broadcasts via WebSocket Hub',
            techSummary:
              'Modular TypeScript game state machines with profanity filtering, speed multipliers, and Vitest multi-socket integration tests.',
            stack: ['TypeScript', 'Socket.IO Rooms', 'Vitest'],
            payload: {
              games: 'quiz|bingo|draw|survive',
              profanity_filter: true,
              turn_sync: 'server_timer',
            },
          },
          {
            id: 'redis-guard',
            label: 'Redis Guard & State',
            sublabel: 'Anti-spam & 60s reconnect',
            icon: ShieldCheck,
            plainWhat:
              'Protects the event from accidental button-mashing or traffic spikes on shared campus Wi-Fi, while holding a player’s spot for 60 seconds if their signal drops.',
            plainImpact:
              'Kept the live campus session stable even when 90+ phones joined from the same network.',
            flowNote: 'Throttles bursts & preserves live player sessions',
            techSummary:
              'Dockerized Redis backing NAT-friendly tiered HTTP rate limiters, per-socket token bucket throttling, and reconnect grace windows.',
            stack: ['Redis', 'Token Bucket', 'Docker'],
            payload: {
              http_limiter: 'nat_friendly',
              socket_throttle: 'token_bucket',
              reconnect_window_sec: 60,
            },
          },
          {
            id: 'playpulse-db',
            label: 'PostgreSQL & Prisma',
            sublabel: 'Decks, hosts & scores',
            icon: Database,
            plainWhat:
              'Stores reusable question decks, team host accounts, and game history so organizers can run future campus events in one click.',
            plainImpact:
              'Keeps custom quiz packs and host credentials organized and ready for every event.',
            flowNote: 'Persists custom decks & host accounts',
            techSummary:
              'Dockerized PostgreSQL database managed via Prisma ORM with schema migrations and environment-backed team host seeding.',
            stack: ['PostgreSQL', 'Prisma', 'Docker'],
            payload: {
              orm: 'prisma',
              storage: 'decks|hosts|sessions',
              deployment: 'docker_vm+hostinger',
            },
          },
        ],
      },
    ],
    connectors: [
      { shape: 'split-2', label: 'Open 2-way WebSocket connections' },
      { shape: 'bus-fan-out-3', label: 'Runs rules, protects traffic & saves' },
    ],
  },
  {
    id: 'kiddoreads',
    tab: 'KidDoReads',
    title: 'How Grade 3 Students Practice Reading',
    defaultNodeId: 'learning-api',
    tiers: [
      {
        layout: 'pair',
        nodes: [
          {
            id: 'students',
            label: '60+ Students',
            sublabel: 'Audio reading games',
            icon: GraduationCap,
            plainWhat:
              'Grade 3 students practice pronunciation, phonemic awareness, word recognition, and reading comprehension through interactive gamified activities.',
            plainImpact:
              'Used actively by 60 students during a live 5-week elementary school rollout.',
            flowNote: 'Plays activities → Learning Engine',
            techSummary:
              'Responsive web client designed for Grade 3 classroom tablets and desktops.',
            stack: ['JavaScript', 'HTML5', 'CSS3'],
            payload: {
              role: 'student',
              module: 'word_audio_match',
              grade: 3,
            },
          },
          {
            id: 'teachers',
            label: 'English Teachers',
            sublabel: 'Track class progress',
            icon: BookOpen,
            plainWhat:
              'Teachers preview assessments, monitor which students need extra reading help, and use an AI assistant to plan follow-up lessons.',
            plainImpact:
              'Saves grading time and highlights struggling learners early.',
            flowNote: 'Reviews analytics → Learning Engine',
            techSummary:
              'Role-based teacher and assistant principal dashboards with real-time assessment analytics.',
            stack: ['Role-Based UI', 'REST Client'],
            payload: {
              role: 'teacher',
              active_students: 60,
              view: 'class_progress',
            },
          },
        ],
      },
      {
        layout: 'pair-linked',
        linkLabel: 'caches',
        bidirectional: true,
        nodes: [
          {
            id: 'learning-api',
            label: 'Literacy Platform',
            sublabel: 'Core classroom server',
            icon: Server,
            plainWhat:
              'The brain behind the app—checks student answers, protects accounts by role (student, teacher, principal), and coordinates reading audio.',
            plainImpact:
              'Ran reliably throughout a full 5-week classroom deployment with zero downtime.',
            flowNote: 'Coordinates classroom traffic ↔ Speed Cache & Helpers',
            techSummary:
              'Python Flask REST API handling authentication, role-based access, and assessment scoring workflows.',
            stack: ['Python', 'Flask', 'REST API'],
            payload: {
              endpoint: '/api/assessments/submit',
              roles: 'student|teacher|admin',
              status: 200,
            },
          },
          {
            id: 'speed-cache',
            label: 'Speed Cache',
            sublabel: 'Instant class loading',
            icon: Zap,
            plainWhat:
              'Keeps frequently used lessons and audio clips ready in fast memory so an entire classroom of 60 kids never waits on loading spinners.',
            plainImpact:
              'Delivers snappy classroom performance even when everyone opens an activity together.',
            flowNote: 'Speeds up Learning Engine responses',
            techSummary:
              'Redis in-memory cache layer deployed on DigitalOcean reducing repeated database & TTS lookups.',
            stack: ['Redis', 'DigitalOcean'],
            payload: {
              cache_hit_ratio: '94.2%',
              ttl_sec: 900,
              healthy: true,
            },
          },
        ],
      },
      {
        layout: 'pair',
        nodes: [
          {
            id: 'ai-voice',
            label: 'Voice & AI Helper',
            sublabel: 'Pronunciation & chat',
            icon: Sparkles,
            plainWhat:
              'Reads words aloud clearly for young learners to mimic and gives teachers an instant AI assistant for literacy tips.',
            plainImpact:
              'Supports audio-first learning for early readers who are still building confidence.',
            flowNote: 'Generates spoken audio & teacher guidance',
            techSummary:
              'Integrates OpenAI API for educator chat guidance and Speechgen.io text-to-speech synthesis.',
            stack: ['OpenAI API', 'Speechgen.io TTS'],
            payload: {
              provider: 'openai+speechgen',
              mode: 'pronunciation_tts',
              voice: 'child_friendly',
            },
          },
          {
            id: 'progress-db',
            label: 'Progress Database',
            sublabel: 'Saved scores · 5 wks',
            icon: Database,
            plainWhat:
              'Safely records every student’s quiz scores and reading improvement over time so teachers can compare pre-test and post-test growth.',
            plainImpact:
              'Backed measurable literacy assessment results across the entire school term.',
            flowNote: 'Stores student progress & assessment history',
            techSummary:
              'MySQL relational database hosted on DigitalOcean storing users, assessments, and progress logs.',
            stack: ['MySQL', 'DigitalOcean', 'Git'],
            payload: {
              region: 'sgp1',
              uptime_weeks: 5,
              backed_up: true,
            },
          },
        ],
      },
    ],
    connectors: [
      { shape: 'fan-in-2', label: 'Live classroom requests' },
      { shape: 'split-2', label: 'Speech & saved scores' },
    ],
  },
];
