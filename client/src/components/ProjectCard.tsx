import { ArrowUpRight } from 'lucide-react';
import { ProjectProps } from '../assets/constants/projects';
import { SpotlightCard } from './MotionPrimitives';
import ProjectVisual from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectProps;
  onSelect: (project: ProjectProps) => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <SpotlightCard
      onClick={() => onSelect(project)}
      className="group flex h-full cursor-pointer flex-col"
    >
      <div className="flex h-full flex-col p-5">
        {/* Top Metadata Row */}
        <div className="mb-3.5 flex items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
          <div className="flex items-center gap-2">
            <span className="text-accent">{project.index}</span>
            <span>·</span>
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>
          <div className="flex items-center gap-1.5">
            {project.metric && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent">
                {project.metric}
              </span>
            )}
            {project.status === 'ongoing' && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-2 py-0.5 text-[10px] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Ongoing
              </span>
            )}
            {project.status === 'maintaining' && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Maintaining
              </span>
            )}
          </div>
        </div>

        {/* Harmonized Browser-Chrome Screenshot Frame */}
        <div className="overflow-hidden rounded-lg border border-hairline bg-elevated">
          <div className="flex items-center gap-1.5 border-b border-hairline bg-surface/90 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-hairline-strong" />
            <span className="h-1.5 w-1.5 rounded-full bg-hairline-strong" />
            <span className="h-1.5 w-1.5 rounded-full bg-hairline-strong" />
            <span className="ml-2 truncate font-mono text-[10px] text-ink-muted">
              {project.id}
            </span>
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-canvas">
            {project.visualType ? (
              <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]">
                <ProjectVisual type={project.visualType} />
              </div>
            ) : (
              <>
                <img
                  src={project.picture}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top opacity-90 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-15" />
              </>
            )}
          </div>
        </div>

        {/* Title & Summary */}
        <div className="mt-4 flex flex-1 flex-col">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
              {project.title}
            </h3>
            <span className="mt-1 inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-ink-muted transition-colors group-hover:text-accent">
              <span>Inspect</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
            {project.description}
          </p>

          {/* Bottom Tech Icons & External Links */}
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-hairline pt-4">
            <div className="flex flex-wrap items-center gap-2">
              {project.stack.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  title={label}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-hairline bg-elevated text-ink-secondary transition-colors group-hover:border-hairline-strong group-hover:text-ink"
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
              ))}
            </div>

            {project.links && project.links.length > 0 && (
              <div className="flex items-center gap-1.5">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={link.label}
                    aria-label={`${project.title} ${link.label}`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors hover:border-accent-border hover:text-accent"
                  >
                    <link.icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
