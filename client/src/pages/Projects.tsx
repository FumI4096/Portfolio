import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import {
  ProjectCategory,
  ProjectProps,
  projects,
} from '../assets/constants/projects';
import { EDITORIAL_EASE, FadeUp } from '../components/MotionPrimitives';

interface ProjectsProps {
  onSelectProject: (project: ProjectProps) => void;
}

const CATEGORIES: ('All' | ProjectCategory)[] = ['All', 'Systems', 'SDK'];

export default function Projects({ onSelectProject }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="border-t border-hairline py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeUp>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                01 / Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Projects
              </h2>
              <p className="mt-2 max-w-lg text-sm text-ink-secondary">
                Select any project to open its technical breakdown, architecture highlights,
                and stack details.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="inline-flex self-start rounded-lg border border-hairline bg-surface p-1 sm:self-auto">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`relative cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                      isActive
                        ? 'text-ink'
                        : 'text-ink-muted hover:text-ink-secondary'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-category-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-md border border-hairline-strong bg-elevated"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </FadeUp>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              >
                <ProjectCard project={project} onSelect={onSelectProject} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
