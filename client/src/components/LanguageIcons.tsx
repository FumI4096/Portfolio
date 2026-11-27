import { IconProps } from '../assets/constants/languages';

export default function LanguageIcon({
  icon: Icon,
  iconLanguage,
  category,
}: IconProps) {
  return (
    <div className="group flex items-center gap-3 rounded-xl border border-hairline bg-surface px-3.5 py-3 transition-colors duration-200 hover:border-accent-border hover:bg-elevated/60">
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-hairline bg-elevated text-ink-secondary transition-colors duration-200 group-hover:border-accent-border group-hover:text-accent">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="truncate font-display text-sm font-medium text-ink">
          {iconLanguage}
        </p>
        <p className="truncate font-mono text-[10px] text-ink-muted">
          {category === 'Infrastructure & Tools' ? 'Infra & Tools' : category}
        </p>
      </div>
    </div>
  );
}
