export interface PullRequestItem {
  number: string;
  title: string;
  status: 'Merged' | 'Merged & Applied';
  date: string;
  url: string;
  proofBadge?: string;
  highlights: string[];
}

export interface ContributionItem {
  id: string;
  owner: string;
  repo: string;
  role: string;
  visibility: 'Public Repo · UPLB DIC' | 'Private Repo · UPLB DIC';
  isPrivate?: boolean;
  upstreamUrl: string;
  forkLabel?: string;
  forkUrl?: string;
  summary: string;
  pullRequests: PullRequestItem[];
  stackTags: string[];
}

export const contributions: ContributionItem[] = [
  {
    id: 'filament-insights',
    owner: 'Darkify19',
    repo: 'filament-insights',
    role: 'Active Contributor · UPLB DIC Dashboard Builder',
    visibility: 'Public Repo · UPLB DIC',
    upstreamUrl: 'https://github.com/Darkify19/filament-insights',
    forkLabel: 'mimon-112/filament-insights',
    forkUrl: 'https://github.com/mimon-112/filament-insights',
    summary:
      "Actively contributing ongoing feature enhancements and admin UX improvements to a senior UPLB DIC engineer's Filament v3–v5 resource dashboard builder package—including dashboard sections, grouped summary tables, per-widget filters, and responsive container grids with zero host Tailwind classes.",
    pullRequests: [
      {
        number: '#8',
        title: 'feat(models): add publishable excluded_models config, wildcard matching, and insights:exclude-models command',
        status: 'Merged',
        date: 'Dec 10, 2026',
        url: 'https://github.com/Darkify19/filament-insights/pull/8',
        highlights: [
          'Ensure that developers can exclude certain models from being published to the dashboard composer by adding a new `excluded_models` configuration option, which supports wildcard matching for model namespaces.',
        ],
      },
      {
        number: '#6',
        title: 'feat(insights): multi-tab dashboard builder, editorial blocks, multi-model templates, design studio, and skeletal loading',
        status: 'Merged',
        date: 'Dec 04, 2026',
        url: 'https://github.com/Darkify19/filament-insights/pull/6',
        highlights: [
          'Added a new template layout and a navigation bar, featuring pre-made sections and widgets, allowing users to quickly compose dashboards with multiple tabs and editorial blocks. It also enables users to create reusable template layouts, allowing for the reuse of dashboard layouts across different data models.',
          'New default and configurable elements (background, borders, horizontal lines, paddings and alignments) on widgets and sections.',
          'Integrated skeletal loading for widgets and sections.',
        ],
      },
      {
        number: '#5',
        title: 'feat: expand insights into a full dashboard composer with relationships, modern charts, editorial blocks, and templates',
        status: 'Merged',
        date: 'Dec 03, 2026',
        url: 'https://github.com/Darkify19/filament-insights/pull/5',
        highlights: [
          'Added new hero/banner widgets (InsightHero, InsightNote), introducing editorial blocks and rich-text content to the dashboard composer.',
          'Expanded insight metrics with new chart types: bar, horizontal bar, stacked bar, line, area, doughnut, pie, distribution (2-column progress list), and cards (mini breakdown card grid).',
          'Updated InsightTable to support BelongsTo relationships, allowing for dynamic filtering and sorting based on related model data.',
          'Added 1-hop relationship support (InsightQuery) for dashboard-level filters, enabling users to filter insights based on related model attributes.',
        ],
      },
      {
        number: '#4',
        title: 'feat: add dashboard sections and grouped summary table widget',
        status: 'Merged',
        date: 'Nov 20, 2026',
        url: 'https://github.com/Darkify19/filament-insights/pull/4',
        highlights: [
          'Added collapsible Dashboard Sections (type: section) with title, description, optional icon/accent, whole-section drag-and-drop preserving child widgets, and non-destructive deletion.',
          'Built a Grouped Summary Table widget (InsightTable) featuring ranks, formatted numbers/currency, share % bars, and show_total toggle with zero DB migrations.',
          'Fixed CSS container-query specificity so full-width cards span 100% edge-to-edge across Filament 3.3, 4, and 5.',
        ],
      },
      {
        number: '#3',
        title:
          'feat: human-friendly widget builder, per-widget filters, card toolbar, preview mode, and responsive container grid',
        status: 'Merged',
        date: 'Nov 19, 2026',
        url: 'https://github.com/Darkify19/filament-insights/pull/3',
        highlights: [
          'Created a focused Add widget slide-over with quick-start templates (KPI Counter, Trend over time, Top breakdown) and a live plain-English preview banner.',
          'Added a floating per-card manager toolbar (width cycler, edit, duplicate, delete), Preview/Exit preview toggle, and allowlisted per-widget filter conditions (enums, booleans, BelongsTo).',
          'Migrated dashboard layout to CSS container queries and added calendar ranges, @hour buckets, and count_distinct aggregates.',
        ],
      },
    ],
    stackTags: ['Laravel', 'Filament v3–v5', 'Livewire', 'Chart.js', 'PHP'],
  },
  {
    id: 'uplb-salarydocs',
    owner: 'Jicoy',
    repo: 'uplb-salarydocs',
    role: 'Enterprise Contributor · UPLB DIC',
    visibility: 'Private Repo · UPLB DIC',
    isPrivate: true,
    upstreamUrl: 'https://github.com/Jicoy/uplb-salarydocs/pull/1',
    forkLabel: 'FumI4096/uplb-salarydocs',
    forkUrl: 'https://github.com/FumI4096/uplb-salarydocs',
    summary:
      "Contributed configurable file handling settings and expanded multi-file upload entries to UPLB's SalaryDocs enterprise payroll document system; reviewed and applied directly into the platform.",
    pullRequests: [
      {
        number: '#1',
        title: 'feat: add configurable file settings and expanded multi-file entries',
        status: 'Merged',
        date: 'Oct 15, 2026',
        url: 'https://github.com/Jicoy/uplb-salarydocs/pull/1',
        highlights: [
          'Added configurable file settings to manage document ingestion rules and upload parameters cleanly.',
          'Expanded multi-file entry support for batch payroll document imports backed by RustFS object storage.',
        ],
      },
    ],
    stackTags: ['Laravel', 'Filament', 'RustFS', 'PostgreSQL', 'PHP'],
  },
];
