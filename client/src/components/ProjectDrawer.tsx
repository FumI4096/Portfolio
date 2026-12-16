import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Lock, Terminal, X } from 'lucide-react';
import { ProjectProps } from '../assets/constants/projects';
import { EDITORIAL_EASE } from './MotionPrimitives';
import ProjectVisual from './ProjectVisual';

interface ProjectDrawerProps {
  project: ProjectProps | null;
  onClose: () => void;
  onOpenSandbox?: () => void;
}

export default function ProjectDrawer({
  project,
  onClose,
  onOpenSandbox,
}: ProjectDrawerProps) {
  const [copiedCmd, setCopiedCmd] = useState(false);

  useEffect(() => {
    setCopiedCmd(false);
  }, [project?.id]);

  const handleCopyCommand = (cmd: string) => {
    navigator.clipboard?.writeText(cmd).catch(() => {});
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1600);
  };
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[95] flex justify-end bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          <motion.aside
            className="flex h-full w-full max-w-xl flex-col border-l border-hairline bg-surface shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Header */}
            <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
              <div className="flex items-center gap-2.5 font-mono text-xs text-ink-muted">
                <span className="text-accent">{project.index}</span>
                <span>/</span>
                <span>{project.category}</span>
                <span>·</span>
                <span>{project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-lg border border-hairline p-1.5 text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {/* Title & Role */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ink-secondary">
                    {project.role}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {project.metric && (
                    <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-medium text-accent">
                      {project.metric}
                    </span>
                  )}
                  {project.status === 'ongoing' && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-[11px] text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      In Development
                    </span>
                  )}
                  {project.status === 'maintaining' && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Maintaining
                    </span>
                  )}
                </div>
              </div>

              {/* Minimal Browser-Framed Preview */}
              <div className="mt-6 overflow-hidden rounded-xl border border-hairline bg-elevated">
                <div className="flex items-center gap-1.5 border-b border-hairline bg-surface/80 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-hairline-strong" />
                  <span className="h-2 w-2 rounded-full bg-hairline-strong" />
                  <span className="h-2 w-2 rounded-full bg-hairline-strong" />
                  <span className="ml-2 truncate font-mono text-[10px] text-ink-muted">
                    preview://{project.id}
                  </span>
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-canvas">
                  {project.visualType ? (
                    <ProjectVisual type={project.visualType} />
                  ) : (
                    <img
                      src={project.picture}
                      alt={`${project.title} interface preview`}
                      className="h-full w-full object-cover object-top"
                    />
                  )}
                </div>
              </div>

              {/* Install Command (if published package/SDK) */}
              {project.installCommand && (
                <div className="mt-6">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Install Package
                    </h4>
                    {project.id === 'kafka-logger' && onOpenSandbox && (
                      <button
                        type="button"
                        onClick={onOpenSandbox}
                        className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] text-accent transition-opacity hover:opacity-80"
                      >
                        <span>Try Live Sandbox</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 font-mono text-xs">
                    <div className="flex min-w-0 items-center gap-2">
                      <Terminal className="h-3.5 w-3.5 shrink-0 text-accent" />
                      <code className="truncate text-ink">{project.installCommand}</code>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCommand(project.installCommand!)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-hairline bg-surface px-2 py-1 text-[11px] text-ink-secondary transition-colors hover:border-accent-border hover:text-accent"
                      aria-label="Copy install command"
                    >
                      {copiedCmd ? (
                        <>
                          <Check className="h-3 w-3 text-accent" />
                          <span className="text-accent">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Overview */}
              <div className="mt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {project.overview}
                </p>
              </div>

              {/* Highlights */}
              <div className="mt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Highlights
                </h4>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div className="mt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map(({ icon: Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-elevated px-2.5 py-1.5 font-mono text-xs text-ink"
                    >
                      <Icon className="h-3.5 w-3.5 text-accent" />
                      <span>{label}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="flex items-center justify-between gap-3 border-t border-hairline bg-elevated/40 px-6 py-4">
              {project.links && project.links.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 font-mono text-xs font-medium text-canvas transition-opacity hover:opacity-85"
                    >
                      <link.icon className="h-3.5 w-3.5" />
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              ) : (
                <span className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
                  <Lock className="h-3.5 w-3.5" />
                  <span>{project.repoNote ?? 'Private / Client Repository'}</span>
                </span>
              )}

              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-lg border border-hairline px-3.5 py-2 font-mono text-xs text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
              >
                Close
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
