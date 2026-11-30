import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  GitFork,
  GitMerge,
  Globe,
  Lock,
} from 'lucide-react';
import { ContributionItem } from '../assets/constants/contributions';
import { EDITORIAL_EASE, SpotlightCard } from './MotionPrimitives';

interface ContributionCardProps {
  contribution: ContributionItem;
}

export default function ContributionCard({ contribution }: ContributionCardProps) {
  const [expandedPrs, setExpandedPrs] = useState<Record<string, boolean>>(() => {
    const first = contribution.pullRequests[0]?.number;
    return first ? { [first]: true } : {};
  });

  const togglePr = (prNumber: string) => {
    setExpandedPrs((prev) => ({ ...prev, [prNumber]: !prev[prNumber] }));
  };

  return (
    <SpotlightCard className="w-full">
      <div className="p-5 sm:p-6">
        {/* Repo Identity & Provenance Header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent">
                <GitMerge className="h-3.5 w-3.5" />
              </span>

              <a
                href={contribution.upstreamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 font-display text-lg font-semibold tracking-tight text-ink transition-colors hover:text-accent sm:text-xl"
              >
                <span className="font-normal text-ink-secondary">
                  {contribution.owner}
                </span>
                <span className="text-ink-muted">/</span>
                <span>{contribution.repo}</span>
                <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </a>

              <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary">
                {contribution.isPrivate ? (
                  <Lock className="h-2.5 w-2.5 text-ink-muted" />
                ) : (
                  <Globe className="h-2.5 w-2.5 text-accent" />
                )}
                <span>{contribution.visibility}</span>
              </span>
            </div>

            <p className="mt-1.5 font-mono text-xs text-ink-muted">
              {contribution.role}
            </p>
          </div>

          {/* Upstream & Fork Quick Links */}
          <div className="flex flex-wrap items-center gap-2">
            {contribution.forkUrl && (
              <a
                href={contribution.forkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-canvas px-2.5 py-1.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-accent-border hover:text-accent"
              >
                <GitFork className="h-3 w-3 text-accent" />
                <span>Fork: {contribution.forkLabel ?? 'mimon-112'}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
            <a
              href={contribution.upstreamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-hairline bg-canvas px-2.5 py-1.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
            >
              <span>{contribution.isPrivate ? 'View PR #1' : 'Upstream'}</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Summary */}
        <p className="mt-4 max-w-4xl text-sm leading-relaxed text-ink-secondary">
          {contribution.summary}
        </p>

        {/* Pull Request Ledger */}
        <div className="mt-5 flex flex-col gap-2.5">
          {contribution.pullRequests.map((pr) => {
            const isOpen = Boolean(expandedPrs[pr.number]);
            return (
              <div
                key={pr.number}
                className="overflow-hidden rounded-xl border border-hairline bg-canvas"
              >
                <div className="flex flex-col gap-2.5 px-3.5 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3 sm:px-4">
                  <button
                    type="button"
                    onClick={() => togglePr(pr.number)}
                    className="flex min-w-0 flex-1 cursor-pointer flex-wrap items-start gap-x-2.5 gap-y-1.5 text-left sm:flex-nowrap"
                    aria-expanded={isOpen}
                  >
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium text-accent">
                      <GitMerge className="h-2.5 w-2.5" />
                      <span>{pr.status}</span>
                    </span>
                    <span className="shrink-0 pt-0.5 font-mono text-xs font-medium text-ink-muted">
                      PR {pr.number}
                    </span>
                    <span className="min-w-0 flex-1 pt-0.5 font-mono text-xs leading-snug font-medium text-ink">
                      {pr.title}
                    </span>
                  </button>

                  <div className="flex shrink-0 items-center justify-between gap-2.5 sm:justify-end">
                    <div className="flex items-center gap-2">
                      {pr.proofBadge && (
                        <span className="hidden items-center gap-1 rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-secondary sm:inline-flex">
                          <CheckCircle2 className="h-2.5 w-2.5 text-accent" />
                          <span>{pr.proofBadge}</span>
                        </span>
                      )}
                      <span className="font-mono text-[10.5px] text-ink-muted">
                        {pr.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={pr.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-hairline bg-surface text-ink-muted transition-colors hover:border-accent-border hover:text-accent"
                        aria-label={`Open PR ${pr.number} on GitHub`}
                        title={`Open PR ${pr.number} on GitHub`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => togglePr(pr.number)}
                        className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md border border-hairline bg-surface text-ink-muted transition-colors hover:border-hairline-strong hover:text-ink"
                        aria-label={isOpen ? 'Collapse PR details' : 'Expand PR details'}
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                      className="overflow-hidden border-t border-hairline bg-surface/60"
                    >
                      <ul className="flex flex-col gap-2 px-4 py-3.5">
                        {pr.highlights.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Stack Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-hairline pt-4">
          {contribution.stackTags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-hairline bg-elevated px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </SpotlightCard>
  );
}
