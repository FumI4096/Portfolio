import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  allStackIcons,
  backEndIcons,
  frontEndIcons,
  StackCategory,
  toolIcons,
} from '../assets/constants/languages';
import LanguageIcon from '../components/LanguageIcons';
import { EDITORIAL_EASE, FadeUp } from '../components/MotionPrimitives';

type StackTab = 'All' | StackCategory;

const TABS: StackTab[] = [
  'All',
  'Frontend',
  'Backend & Data',
  'Infrastructure & Tools',
];

export default function Stack() {
  const [activeTab, setActiveTab] = useState<StackTab>('All');

  const items =
    activeTab === 'All'
      ? allStackIcons
      : activeTab === 'Frontend'
        ? frontEndIcons
        : activeTab === 'Backend & Data'
          ? backEndIcons
          : toolIcons;

  return (
    <section id="stack" className="border-t border-hairline py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeUp>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                03 / Technical Matrix
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Stack &amp; Tooling
              </h2>
              <p className="mt-2 max-w-lg text-sm text-ink-secondary">
                Languages, frameworks, databases, and distributed infrastructure used across
                production environments and personal systems.
              </p>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-1 self-start rounded-lg border border-hairline bg-surface p-1 lg:self-auto">
              {TABS.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`relative cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                      active
                        ? 'text-ink'
                        : 'text-ink-muted hover:text-ink-secondary'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="stack-tab-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-md border border-hairline-strong bg-elevated"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </FadeUp>

        <motion.div
          layout
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={`${item.category}-${item.iconLanguage}`}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              >
                <LanguageIcon
                  icon={item.icon}
                  iconLanguage={item.iconLanguage}
                  category={item.category}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
