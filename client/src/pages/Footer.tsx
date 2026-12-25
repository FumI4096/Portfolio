import { Command } from 'lucide-react';
import { FaBriefcase, FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiHuggingface } from 'react-icons/si';
import BrandMark from '../components/BrandMark';

interface FooterProps {
  onOpenPalette: () => void;
}

const SOCIALS = [
  {
    label: 'GitHub (Personal)',
    tag: 'Personal',
    href: 'https://github.com/FumI4096',
    icon: FaGithub,
  },
  {
    label: 'GitHub (UPLB)',
    tag: 'UPLB',
    href: 'https://github.com/mimon-112',
    icon: FaGithub,
  },
  {
    label: 'LinkedIn',
    tag: undefined,
    href: 'https://www.linkedin.com/in/seimon-elias-maiquez-3159602b1/',
    icon: FaLinkedin,
  },
  {
    label: 'JobStreet',
    tag: 'JobStreet',
    href: 'https://ph.jobstreet.com/profiles/seimonelias-maiquez-55hrpd28kq',
    icon: FaBriefcase,
  },
  {
    label: 'Hugging Face',
    tag: 'Hugging Face',
    href: 'https://huggingface.co/Fumiipo2',
    icon: SiHuggingface,
  },
];

export default function Footer({ onOpenPalette }: FooterProps) {
  return (
    <footer className="border-t border-hairline bg-canvas py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-3">
            <BrandMark />
            <span className="h-3 w-px bg-hairline-strong" />
            <span className="font-mono text-xs text-ink-secondary">
              Seimon Elias S. Maiquez
            </span>
          </div>
          <p className="font-mono text-[11px] text-ink-muted">
            © 2026 Mimon. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-hairline bg-surface px-2.5 py-1.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
          >
            <Command className="h-3 w-3 text-accent" />
            <span>Command Palette</span>
            <kbd className="rounded bg-elevated px-1 text-[10px] text-ink-muted">⌘K</kbd>
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            {SOCIALS.map(({ label, tag, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className={`inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-hairline bg-surface text-ink-secondary transition-colors hover:border-accent-border hover:text-accent ${
                  tag ? 'px-2.5 font-mono text-[11px]' : 'w-8'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tag && <span>{tag}</span>}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
