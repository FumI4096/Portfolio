import CfnrImg from '../images/cfnrlegacy.png';
import ClsImg from '../images/uplbcls.png';
import PlayPulseImg from '../images/playpulse.jpg';
import PrimoImg from '../images/primo.jpg';
import OculaImg from '../images/ocula.jpg';
import YzImg from '../images/yzplatform.png';
import KdrImg from '../images/kdrimg.png';
import TrackhubImg from '../images/trackhubimg.jpg';
import HarbestImg from '../images/harbestimg.jpg';
import PmsImage from '../images/pmsimage.jpg';

import { FiExternalLink, FiGithub, FiPackage } from 'react-icons/fi';
import { DiMsqlServer, DiMysql, DiRedis } from 'react-icons/di';
import {
  FaJava,
  FaAndroid,
  FaPython,
  FaLaravel,
  FaDiscord,
  FaPhp,
  FaDocker,
  FaReact,
  FaNodeJs,
} from 'react-icons/fa';
import {
  SiSqlite,
  SiClarifai,
  SiFlask,
  SiApachekafka,
  SiFilament,
  SiTypescript,
  SiSocketdotio,
  SiPrisma,
  SiPm2,
  SiHostinger,
  SiVite,
  SiWebgl,
  SiPytorch,
  SiOnnx,
  SiHuggingface,
  SiFastapi,
  SiGooglegemini,
} from 'react-icons/si';
import { RiTailwindCssFill } from 'react-icons/ri';
import { AiOutlineOpenAI } from 'react-icons/ai';
import { LuSpeech } from 'react-icons/lu';
import { BiLogoPostgresql } from 'react-icons/bi';
import { IconType } from 'react-icons';
import { ProjectVisualType } from '../../components/ProjectVisual';

export type ProjectCategory = 'Systems' | 'SDK';
export type ProjectStatus = 'ongoing' | 'maintaining';

export interface ProjectStackItem {
  icon: IconType;
  label: string;
}

export interface ProjectLinkItem {
  icon: IconType;
  label: string;
  href: string;
}

export interface ProjectProps {
  id: string;
  index: string;
  title: string;
  year: string;
  role: string;
  category: ProjectCategory;
  picture?: string;
  visualType?: ProjectVisualType;
  description: string;
  overview: string;
  highlights: string[];
  stack: ProjectStackItem[];
  links?: ProjectLinkItem[];
  installCommand?: string;
  metric?: string;
  repoNote?: string;
  status?: ProjectStatus;
}

export const projects: ProjectProps[] = [
  {
    id: 'primo',
    index: '01',
    title: 'Primo',
    year: '2026',
    role: 'Creator & AI Agent Developer',
    category: 'Systems',
    picture: PrimoImg,
    description:
      'A personal companion AI agent combining an expressive simulated robot body with multimodal webcam vision, neural voice, persistent memory, and web research.',
    overview:
      'Built as the software foundation for a future Raspberry Pi companion robot, accessible via a web dashboard and CLI. Pairs animated expressions, movement, and obstacle awareness with hands-free voice, camera vision, and local file tools.',
    highlights: [
      'Expressive companion body simulation with animated eyes, head servos, room radar, and boundary reflexes ready for Raspberry Pi hardware',
      'Multimodal webcam vision, neural voice synthesis, and hands-free conversation mode alongside sandboxed file exploration and web research',
    ],
    stack: [
      { icon: FaPython, label: 'Python' },
      { icon: SiFastapi, label: 'FastAPI' },
      { icon: SiGooglegemini, label: 'Gemini API' },
      { icon: LuSpeech, label: 'Edge TTS' },
    ],
    links: [
      {
        icon: FiGithub,
        label: 'GitHub',
        href: 'https://github.com/FumI4096/Primo',
      },
    ],
    status: 'ongoing',
  },
  {
    id: 'ocula',
    index: '02',
    title: 'Ocula',
    year: '2026',
    role: 'Creator & Computer Vision / ML Engineer',
    category: 'Systems',
    picture: OculaImg,
    description:
      'A browser-based dual-engine fatigue detector combining MediaPipe Face Landmarker (EAR/PERCLOS) with a custom INT8 MobileNetV2 ONNX CNN for real-time ocular fatigue classification.',
    overview:
      'Real-time ocular fatigue monitor running entirely inside the browser via WebGL/WASM and ONNX Runtime Web—no video frames ever leave the device. Users can toggle live between landmark geometry and a PyTorch-trained MobileNetV2 eye classifier, complete with a webcam-free Demo Mode.',
    highlights: [
      'Dual-engine in-browser tracking: Google MediaPipe Face Landmarker (478 landmarks) + live toggleable INT8 MobileNetV2 ONNX CNN (2.32 MB)',
      'Transfer-learned MobileNetV2 in PyTorch on the MRL Eye Dataset (subject-grouped split), reaching 97.03% accuracy, 97.05% F1, and 0.9965 ROC-AUC',
      'Combines 5s personal calibration, EAR, 60s PERCLOS, blink rhythm, and false-positive defenses (smile gating & intentional rest) with 20-20-20 recovery prompts',
    ],
    stack: [
      { icon: FaReact, label: 'React' },
      { icon: SiTypescript, label: 'TypeScript' },
      { icon: SiVite, label: 'Vite' },
      { icon: RiTailwindCssFill, label: 'Tailwind CSS' },
      { icon: SiWebgl, label: 'MediaPipe · WebGL' },
      { icon: SiPytorch, label: 'PyTorch' },
      { icon: SiOnnx, label: 'ONNX Runtime Web' },
    ],
    links: [
      {
        icon: FiGithub,
        label: 'GitHub',
        href: 'https://github.com/FumI4096/Ocula',
      },
      {
        icon: SiHuggingface,
        label: 'Hugging Face',
        href: 'https://huggingface.co/Fumiipo2/ocula-eye-state-mobilenetv2',
      },
      {
        icon: FiExternalLink,
        label: 'Live Demo',
        href: 'https://fumi4096.github.io/Ocula/',
      },
    ],
    status: 'maintaining',
  },
  {
    id: 'cfnr-legacy',
    index: '03',
    title: 'CFNR Legacy',
    year: '2026',
    role: 'Full-Stack Developer · UPLB DIC',
    category: 'Systems',
    picture: CfnrImg,
    description:
      'Management information system for UPLB CFNR featuring document workflows, Kafka personnel retrievals, committee approval paths, and FSR workload computation.',
    overview:
      'Created for the University of the Philippines Los Baños — College of Forestry and Natural Resources (CFNR) under UPLB DIC. Unifies institutional document management, real-time Kafka-filtered retrievals across personnel, appointments, and units, multi-stage contributor/committee approval queues, and automated Faculty Service Record (FSR) workload computation.',
    highlights: [
      'Built Kafka-filtered data retrieval flows syncing personnel, appointments, and academic units seamlessly',
      'Designed a raw submission approval-path module supporting multi-level review across contributors and committees',
      'Featuring Faculty Service Record (FSR) and REPS Service Record (RSR) modules computing unit credits across published research, course workload, and institutional contributions',
      'Built with Laravel, Filament, PostgreSQL, and Supervisor for Kafka-filtered background jobs, deployed on Ubuntu VM with Nginx reverse proxy',
    ],
    stack: [
      { icon: FaLaravel, label: 'Laravel' },
      { icon: SiFilament, label: 'Filament' },
      { icon: RiTailwindCssFill, label: 'Tailwind CSS' },
      { icon: BiLogoPostgresql, label: 'PostgreSQL' },
      { icon: DiRedis, label: 'Redis' },
      { icon: SiApachekafka, label: 'Apache Kafka' },
      { icon: FaDocker, label: 'Docker' },
    ],
    repoNote: 'Internal · UPLB DIC System',
    status: 'maintaining',
  },
  {
    id: 'uplb-cls',
    index: '04',
    title: 'UPLB CLS',
    year: '2026',
    role: 'Backend & Messaging Engineer · UPLB DIC',
    category: 'Systems',
    picture: ClsImg,
    description:
      'Centralized Logging System aggregating structured audit events and operational telemetry across UPLB enterprise applications via Apache Kafka.',
    overview:
      'Core institutional observability and audit logging infrastructure developed for UPLB Digital Innovation Center. Standardizes how distributed university applications emit, transport, validate, and retain structured activity logs through an event-driven Kafka backbone.',
    highlights: [
      'Event-driven Kafka ingestion pipeline collecting 40,000+ structured logs across UPLB applications via the mimon/kafka-logger SDK',
      'Built an internal Log Ingestion API secured by CLS-issued authoritative API keys so non-Laravel campus apps can authenticate and push structured logs',
      'Implemented micro-batch ingestion and database partitioning for high-throughput query and storage optimization',
      'Built a monthly Parquet export module preserving cold-storage audit archives in RustFS object storage',
    ],
    stack: [
      { icon: SiApachekafka, label: 'Apache Kafka' },
      { icon: FaLaravel, label: 'Laravel' },
      { icon: SiFilament, label: 'Filament' },
      { icon: RiTailwindCssFill, label: 'Tailwind CSS' },
      { icon: BiLogoPostgresql, label: 'PostgreSQL' },
      { icon: DiRedis, label: 'Redis' },
      { icon: FaDocker, label: 'Docker' },
    ],
    metric: '40K+ logs',
    repoNote: 'Internal · UPLB DIC Infrastructure',
    status: 'ongoing',
  },
  {
    id: 'play-pulse',
    index: '05',
    title: 'PlayPulse',
    year: '2026',
    role: 'Full-Stack & Real-Time Engineer · UPLB DIC',
    category: 'Systems',
    picture: PlayPulseImg,
    description:
      'Gamified real-time live party and icebreaker platform featuring 4 server-authoritative Socket.IO multiplayer games with zero-login guest play.',
    overview:
      'Built for occupational events among UPLB departments and offices as a one-screen, everyone-plays multiplayer platform hosting Quiz Bee, Human Bingo (selfie-based), Draw Me (HTML5 Canvas sketch-and-guess), and Built Different. Built around server-authoritative Socket.IO game engines, and Docker + PM2 + Nginx VM deployment.',
    highlights: [
      'Implemented authenticated JWTs, rotating HttpOnly Refresh Tokens with reuse revocation, and accessible guest room joins',
      'Deployed to production VM and Hostinger with Dockerized PostgreSQL (Prisma) and Redis, PM2-managed API/client processes, and host Nginx reverse proxy',
    ],
    stack: [
      { icon: FaReact, label: 'React' },
      { icon: SiTypescript, label: 'TypeScript' },
      { icon: FaNodeJs, label: 'Node.js' },
      { icon: SiSocketdotio, label: 'Socket.IO' },
      { icon: BiLogoPostgresql, label: 'PostgreSQL' },
      { icon: SiPrisma, label: 'Prisma' },
      { icon: DiRedis, label: 'Redis' },
      { icon: FaDocker, label: 'Docker' },
      { icon: SiPm2, label: 'PM2' },
      { icon: SiHostinger, label: 'Hostinger' }
    ],
    metric: '90+ Users',
    repoNote: 'Private · DIC-ISDS (UPLB DIC)',
    status: 'maintaining',
  },
  {
    id: 'kafka-logger',
    index: '06',
    title: 'mimon/kafka-logger',
    year: '2026',
    role: 'Package Author · Packagist SDK',
    category: 'SDK',
    visualType: 'kafka-sdk',
    description:
      'Standardized enterprise Kafka log payload builder and schema validator published on Packagist for UPLB Centralized Logging System.',
    overview:
      'Published PHP/Laravel SDK that abstracts Kafka log envelope construction and schema validation for UPLB DIC services. Guarantees every producer emits consistent, validated payloads into UPLB CLS with minimal setup.',
    highlights: [
      'Fluent payload builder API enforcing consistent metadata headers, actor context, and strict schema validation',
      'Published on Packagist (mimon/kafka-logger) for seamless Composer installation across Laravel/PHP services',
      'Eliminates cross-service logging drift and standardizes centralized message handling for UPLB CLS',
    ],
    stack: [
      { icon: FaPhp, label: 'PHP' },
      { icon: FaLaravel, label: 'Laravel' },
      { icon: SiApachekafka, label: 'Apache Kafka' },
    ],
    installCommand: 'composer require mimon/kafka-logger',
    links: [
      {
        icon: FiGithub,
        label: 'GitHub',
        href: 'https://github.com/FumI4096/kafka-logger',
      },
      {
        icon: FiPackage,
        label: 'Packagist',
        href: 'https://packagist.org/packages/mimon/kafka-logger',
      },
      {
        icon: FiExternalLink,
        label: 'Docs',
        href: 'https://fumi4096.github.io/Kafka-docs/#kafka-logger',
      },
    ],
  },
  {
    id: 'kafka-filter',
    index: '07',
    title: 'mimon/kafka-filter',
    year: '2026',
    role: 'Package Author · Filament Plugin & SDK',
    category: 'SDK',
    visualType: 'kafka-filter',
    description:
      'Reusable Filament (v3–v5) plugin and Laravel filter engine for filtering incoming Kafka consumer messages via row-level predicates and allowlisted field projection.',
    overview:
      'Modular Laravel & Filament package designed to let teams manage Kafka consumer filtering rules declaratively—dropping non-matching topic messages and projecting only allowlisted payload fields before persistence.',
    highlights: [
      'Drop-in Filament PanelProvider plugin supporting Filament v3, v4, and v5 for managing Kafka filter rules',
      'Row-level predicate filtering and allowlisted field projection via KafkaFilter::apply($topic, $payload)',
      'Zero-boilerplate FilterableKafkaConsumer::wrap() adapter compatible with mateusjunges/laravel-kafka consumers',
    ],
    stack: [
      { icon: FaPhp, label: 'PHP' },
      { icon: FaLaravel, label: 'Laravel' },
      { icon: SiFilament, label: 'Filament' },
      { icon: SiApachekafka, label: 'Apache Kafka' },
    ],
    installCommand: 'composer require mimon/kafka-filter',
    links: [
      {
        icon: FiGithub,
        label: 'GitHub',
        href: 'https://github.com/FumI4096/kafka-filter',
      },
      {
        icon: FiPackage,
        label: 'Packagist',
        href: 'https://packagist.org/packages/mimon/kafka-filter',
      },
      {
        icon: FiExternalLink,
        label: 'Docs',
        href: 'https://fumi4096.github.io/Kafka-docs/#kafka-filter',
      },
    ],
    status: 'ongoing',
  },
  {
    id: 'yakuza-platform',
    index: '08',
    title: 'Yakuza Platform',
    year: '2026',
    role: 'Backend & Bot Engineer',
    category: 'Systems',
    picture: YzImg,
    description:
      'Authenticated staff operations portal synchronized with a dedicated Discord bot for community moderation.',
    overview:
      'Built a centralized Laravel staff management portal gated via Discord OAuth2, paired with a companion Discord bot that mirrors staff permissions, operational logs, and community workflows.',
    highlights: [
      'Discord OAuth2 authentication with role-gated authorization for verified staff members',
      'PostgreSQL-backed staff directory, activity tracking, and synchronized bot commands',
    ],
    stack: [
      { icon: FaLaravel, label: 'Laravel' },
      { icon: BiLogoPostgresql, label: 'PostgreSQL' },
      { icon: FaDiscord, label: 'Discord API' },
    ],
  },
  {
    id: 'kiddoreads',
    index: '09',
    title: 'KidDoReads',
    year: '2025',
    role: 'Lead Developer · Capstone',
    category: 'Systems',
    picture: KdrImg,
    description:
      'AI-assisted English literacy and phonemic assessment platform deployed for Grade 3 students and educators.',
    overview:
      'Architected and led development of a full-stack literacy platform for Colegio de San Juan de Letran Calamba, actively serving 60 students, 1 teacher, and 1 assistant principal across structured reading assessments.',
    highlights: [
      'Integrated OpenAI API for an educator assistant chatbot and Speechgen.io text-to-speech for pronunciation modules',
      'Redis caching paired with MySQL & Flask REST APIs to keep classroom sessions fast and reliable',
      'Successfully deployed and maintained on DigitalOcean over a 5-week live classroom rollout',
    ],
    stack: [
      { icon: SiFlask, label: 'Flask' },
      { icon: DiMysql, label: 'MySQL' },
      { icon: DiRedis, label: 'Redis' },
      { icon: AiOutlineOpenAI, label: 'OpenAI' },
      { icon: LuSpeech, label: 'Text-to-Speech' },
    ],
  },
  {
    id: 'trackhub',
    index: '10',
    title: 'TrackHub',
    year: '2024',
    role: 'Android Developer',
    category: 'Systems',
    picture: TrackhubImg,
    description:
      'Campus lost-and-found Android application with AI-powered image tagging and item matching feeds.',
    overview:
      'Native Android mobile platform enabling students to report, categorize, and comment on lost or found campus belongings using computer vision classification to speed up item recovery.',
    highlights: [
      'Integrated Clarifai vision API and OpenAI to assist with automatic item categorization and descriptions',
      'Native Java & Android SDK implementation with local SQLite persistence',
      'Real-time community feed for lost/found posts and threaded recovery comments',
    ],
    stack: [
      { icon: FaJava, label: 'Java' },
      { icon: FaAndroid, label: 'Android' },
      { icon: SiSqlite, label: 'SQLite' },
      { icon: SiClarifai, label: 'Clarifai' },
      { icon: AiOutlineOpenAI, label: 'OpenAI' },
    ],
    links: [
      {
        icon: FiGithub,
        label: 'GitHub Repository',
        href: 'https://github.com/FumI4096/TrackHub',
      },
    ],
  },
  {
    id: 'harbest',
    index: '11',
    title: 'HarBest',
    year: '2024',
    role: 'Software Developer',
    category: 'Systems',
    picture: HarbestImg,
    description:
      'Self-service agricultural kiosk platform for browsing soils, fertilizers, and farm tools with live order costing.',
    overview:
      'Desktop kiosk commerce system built in Java and MySQL for agricultural supply storefronts, enabling quick category browsing, quantity adjustments, discount calculations, and cart checkout.',
    highlights: [
      'Category-driven kiosk UI with instant discount and running order-cost computation',
      'MySQL relational product inventory and transactional order recording',
      'Touch-friendly layout tailored for quick in-store customer ordering',
    ],
    stack: [
      { icon: FaJava, label: 'Java' },
      { icon: DiMysql, label: 'MySQL' },
    ],
    links: [
      {
        icon: FiGithub,
        label: 'GitHub Repository',
        href: 'https://github.com/FumI4096/HarBest',
      },
    ],
  },
  {
    id: 'payroll-system',
    index: '12',
    title: 'Payroll System',
    year: '2024',
    role: 'Software Developer',
    category: 'Systems',
    picture: PmsImage,
    description:
      'Desktop payroll and employee records system handling compensation calculations, benefits, and leave filings.',
    overview:
      'Python desktop application connected to Microsoft SQL Server for structured employee onboarding, administrative role assignment, leave filing, and automated salary computation.',
    highlights: [
      'Integrated leave-filing queue and payroll deduction/benefit computation',
      'Structured MS SQL Server schema ensuring reliable financial record storage',
    ],
    stack: [
      { icon: FaPython, label: 'Python' },
      { icon: DiMsqlServer, label: 'MS SQL Server' },
    ],
    links: [
      {
        icon: FiGithub,
        label: 'GitHub Repository',
        href: 'https://github.com/FumI4096/Payroll-System',
      },
    ],
  },
];
