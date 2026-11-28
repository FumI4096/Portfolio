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
  visibility: 'Public · Open Source' | 'Private · UPLB Enterprise';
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
    role: 'Active Contributor · Ongoing Dashboard Builder Improvements',
    visibility: 'Public · Open Source',
    upstreamUrl: 'https://github.com/Darkify19/filament-insights',
    forkLabel: 'mimon-112/filament-insights',
    forkUrl: 'https://github.com/mimon-112/filament-insights',
    summary:
      "Actively contributing ongoing feature enhancements and admin UX improvements to a senior engineer's Filament v3–v5 resource dashboard builder package—including dashboard sections, grouped summary tables, per-widget filters, and responsive container grids with zero host Tailwind classes.",
    pullRequests: [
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
    visibility: 'Private · UPLB Enterprise',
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
        status: 'Merged & Applied',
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
