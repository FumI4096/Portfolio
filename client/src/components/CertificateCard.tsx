import { ArrowUpRight } from 'lucide-react';
import { CertificateProps } from '../assets/constants/certificates';
import { SpotlightCard } from './MotionPrimitives';

export default function CertificateCard({
  title,
  issuer,
  picture,
  issued,
  link,
}: CertificateProps) {
  return (
    <SpotlightCard className="group h-full">
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-full items-center gap-4 p-4 sm:gap-5 sm:p-5"
      >
        {/* Uniform Badge Well */}
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-hairline bg-elevated p-2.5 sm:h-18 sm:w-18">
          <img
            src={picture}
            alt={`${issuer} — ${title}`}
            loading="lazy"
            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Metadata */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
            <span className="text-accent">{issuer}</span>
            <span>·</span>
            <span>{issued}</span>
          </div>
          <h3 className="mt-1 line-clamp-2 font-display text-sm font-semibold text-ink transition-colors group-hover:text-accent sm:text-base">
            {title}
          </h3>
        </div>

        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
      </a>
    </SpotlightCard>
  );
}
