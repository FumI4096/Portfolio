export interface ExperienceProps {
  date: string;
  role: string;
  positionType?: string;
  title: string;
  client: string;
  isCurrent?: boolean;
  orderedList: string[];
  stackTags: string[];
}

export const experiences: ExperienceProps[] = [
  {
    date: 'Sep 2026 — Present',
    role: 'Junior Software Engineer (Programmer)',
    positionType: 'Contract',
    title: 'CFNR Legacy & UPLB CLS',
    client:
      'University of the Philippines Los Baños (UPLB) — Digital Innovation Center (DIC) - Information System and Database Section (ISDS)',
    isCurrent: true,
    orderedList: [
      'Developed CFNR Legacy, a management information system for CFNR featuring document management, Kafka-filtered personnel/unit retrievals, committee approval-path workflows, and FSR/RSR workload unit computation.',
      "Authored mimon/kafka-logger, a Composer SDK with fluent payload builders and automatic auth/error listeners powering event ingestion into UPLB's logging pipeline.",
      'Developing UPLB CLS, an event-driven centralized logging system (40K+ logs ingested) featuring an internal API-key-authenticated ingestion API for non-Laravel apps, micro-batch ingestion, database partitioning, and monthly Parquet cold-storage exports archived in RustFS.',
      'Contributed configurable file settings and multi-file document imports to UPLB SalaryDocs backed by RustFS object storage.',
      'Actively contributing ongoing feature and UX improvements to Darkify19/filament-insights, including dashboard sections, grouped summary tables (InsightTable), per-widget filters, and responsive container grids.',
    ],
    stackTags: [
      'Laravel',
      'Filament',
      'Tailwind CSS',
      'PostgreSQL',
      'Redis',
      'Kafka',
      'RustFS',
      'Parquet',
      'Docker',
      'Git',
    ],
  },
  {
    date: 'Aug 2026 — Sep 2026',
    role: 'Full-Stack Developer',
    positionType: 'Internship',
    title: 'Reservation Platform',
    client: 'CertiCode',
    orderedList: [
      'Built a reservation system featuring asynchronous email message queues, JWT authentication, and Google OAuth sign-in.',
      'Designed the high-level system architecture, including relational database schemas, REST APIs, and end-to-end user workflows.',
    ],
    stackTags: ['Laravel', 'ReactJS', 'MySQL', 'Google OAuth', 'SMTP'],
  },
  {
    date: 'Mar 2026 — May 2026',
    role: 'Full-Stack Developer',
    positionType: 'Internship',
    title: 'Training Management System',
    client:
      'Department of Information and Communications Technology (DICT) — CALABARZON',
    orderedList: [
      'Collaborated with fellow interns to develop a full-stack Training Management System for DICT, leading backend engineering and API testing.',
      'Designed the relational database schema and developed REST API endpoints for course management and staff registration workflows.',
      'Engineered 90% of the admin panel client and server layers, including staff management, course management, JWT authentication, and audit logging.',
    ],
    stackTags: [
      'ReactJS',
      'Flask',
      'PostgreSQL',
      'Python',
      'SQLAlchemy',
      'Axios',
      'Postman',
      'Git',
    ],
  },
  {
    date: 'Jan 2025 — Jan 2026',
    role: 'Lead Developer',
    positionType: 'Capstone Project',
    title: 'KidDoReads',
    client: 'Colegio de San Juan de Letran Calamba — Basic Education Department',
    orderedList: [
      'Designed the complete system architecture, database schema, REST APIs, diagrams, and core learning workflows.',
      'Developed a role-based literacy platform actively used by 60 students, 1 teacher, and 1 assistant principal.',
      'Integrated OpenAI API for an educator chatbot assistant and Speechgen.io text-to-speech for student pronunciation activities.',
      'Deployed and maintained the production platform on DigitalOcean for 5 weeks with stable performance and active daily usage.',
    ],
    stackTags: [
      'Python',
      'Flask',
      'MySQL',
      'Redis',
      'OpenAI',
      'JavaScript',
      'DigitalOcean',
      'Git',
    ],
  },
];
