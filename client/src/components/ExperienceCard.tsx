import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ExperienceProps } from '../assets/constants/experiences';
import { EDITORIAL_EASE } from './MotionPrimitives';

export default function ExperienceCard({
  date,
  role,
  positionType,
  title,
  client,
  isCurrent,
  orderedList,
  stackTags,
}: ExperienceProps) {
  const initialCount = isCurrent ? 2 : 1;
  const hasMore = orderedList.length > initialCount;
  const [expanded, setExpanded] = useState(Boolean(isCurrent));

  const visibleItems = expanded ? orderedList : orderedList.slice(0, initialCount);
  const hiddenCount = orderedList.length - initialCount;

  return (
    <article className="relative pl-7 sm:pl-10">
      {/* Timeline Node */}
      <span
        className={`absolute top-1.5 -left-[5px] flex h-2.5 w-2.5 items-center justify-center rounded-full border ${
          isCurrent
            ? 'border-accent bg-accent shadow-[0_0_0_4px_var(--accent-soft)]'
            : 'border-hairline-strong bg-canvas'
        }`}
        aria-hidden="true"
      />

      <div className="rounded-xl border border-hairline bg-surface p-5 transition-colors duration-200 hover:border-hairline-strong sm:p-6">
        {/* Top Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-ink-muted">{date}</span>
          <div className="flex items-center gap-2">
            {isCurrent && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Current
              </span>
            )}
            {positionType && (
              <span className="rounded-full border border-hairline bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary">
                {positionType}
              </span>
            )}
          </div>
        </div>

        {/* Role & Client */}
        <h3 className="mt-2.5 font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
          {role}
          {title ? (
            <span className="font-normal text-ink-secondary"> · {title}</span>
          ) : null}
        </h3>
        <p className="mt-1 font-mono text-xs text-ink-secondary">{client}</p>

        {/* Bullets with Smooth Progressive Disclosure */}
        <ul className="mt-4 flex flex-col gap-2.5 border-t border-hairline pt-4">
          {visibleItems.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <AnimatePresence initial={false}>
          {hasMore && (
            <motion.button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="mt-3 inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-accent transition-opacity hover:opacity-80"
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            >
              <span>
                {expanded
                  ? 'Show less'
                  : `Show ${hiddenCount} more ${hiddenCount === 1 ? 'detail' : 'details'}`}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  expanded ? 'rotate-180' : ''
                }`}
              />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Stack Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {stackTags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-hairline bg-elevated px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
