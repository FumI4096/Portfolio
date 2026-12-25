import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Command,
  FileText,
  Menu,
  Moon,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { FaBriefcase, FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiHuggingface } from 'react-icons/si';
import BrandMark from './BrandMark';
import { useTheme } from '../context/ThemeContext';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface NavProps {
  onOpenPalette: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { id: 'projects', num: '01', label: 'Projects' },
  { id: 'contributions', num: '02', label: 'Contributions' },
  { id: 'experience', num: '03', label: 'Experience' },
  { id: 'stack', num: '04', label: 'Stack' },
  { id: 'credentials', num: '05', label: 'Credentials' },
  { id: 'contacts', num: '06', label: 'Contact' },
];

const SHEET_SOCIALS = [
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
    tag: undefined,
    href: 'https://ph.jobstreet.com/profiles/seimonelias-maiquez-55hrpd28kq',
    icon: FaBriefcase,
  },
  {
    label: 'Hugging Face',
    tag: undefined,
    href: 'https://huggingface.co/Fumiipo2',
    icon: SiHuggingface,
  },
];

export default function Nav({ onOpenPalette, onOpenResume }: NavProps) {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const lockUntilRef = useRef<number>(0);

  useEffect(() => {
    const ids = [
      'home',
      'architecture',
      'projects',
      'sdk',
      'contributions',
      'experience',
      'stack',
      'credentials',
      'contacts',
    ];
    let rafId = 0;

    const updateActive = () => {
      if (Date.now() < lockUntilRef.current) return;

      const scrollY = window.scrollY;
      const viewportBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (viewportBottom >= docHeight - 24) {
        setActiveSection(ids[ids.length - 1]);
        return;
      }

      const probeY = scrollY + 140;
      let current = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (top <= probeY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActive();
      });
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    document.body.style.overflow = '';
    setMobileOpen(false);
    setActiveSection(id);
    lockUntilRef.current = Date.now() + 650;

    window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleOpenResumeFromSheet = () => {
    setMobileOpen(false);
    window.setTimeout(() => onOpenResume(), 120);
  };

  const mobileSheet =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <>
                {/* Dimmed Blurred Backdrop (Zero Page Shift) */}
                <motion.div
                  key="nav-sheet-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setMobileOpen(false)}
                  className="fixed inset-0 top-16 z-[60] bg-black/55 backdrop-blur-sm lg:hidden"
                  aria-hidden="true"
                />

                {/* Floating Frosted Glass Navigation Sheet */}
                <motion.nav
                  key="nav-sheet-card"
                  initial={{ opacity: 0, y: -12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.97 }}
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  className="fixed inset-x-4 top-[4.75rem] z-[65] mx-auto max-w-md overflow-hidden rounded-2xl border border-hairline-strong bg-surface/95 shadow-2xl backdrop-blur-xl lg:hidden"
                  aria-label="Mobile Navigation"
                >
                  {/* Sheet Header */}
                  <div className="flex items-center justify-between border-b border-hairline px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    <span>Navigation</span>
                    <span className="text-ink-secondary">
                      <span className="text-accent">~/</span>
                      {activeSection}
                    </span>
                  </div>

                  {/* Staggered Numbered Editorial Links */}
                  <div className="flex flex-col gap-1 p-2.5">
                    {NAV_LINKS.map((link, idx) => {
                      const isActive = activeSection === link.id;
                      return (
                        <motion.button
                          key={link.id}
                          type="button"
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.2,
                            delay: idx * 0.035,
                            ease: EDITORIAL_EASE,
                          }}
                          onClick={() => scrollToSection(link.id)}
                          className={`group flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                            isActive
                              ? 'border border-accent-border bg-accent-soft text-ink'
                              : 'border border-transparent text-ink-secondary hover:bg-elevated hover:text-ink'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`font-mono text-[11px] ${
                                isActive
                                  ? 'text-accent'
                                  : 'text-ink-muted group-hover:text-accent'
                              }`}
                            >
                              {link.num}
                            </span>
                            <span className="font-display text-sm font-semibold tracking-tight">
                              {link.label}
                            </span>
                          </span>

                          <span className="flex items-center gap-2 font-mono text-[11px]">
                            <span className="text-ink-muted">~/{link.id}</span>
                            {isActive ? (
                              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                            ) : (
                              <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted opacity-0 transition-opacity group-hover:opacity-100" />
                            )}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Quick-Action Footer */}
                  <div className="border-t border-hairline bg-elevated/50 p-3">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => scrollToSection('sdk')}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-hairline bg-surface px-3 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-accent-border hover:text-accent"
                      >
                        <Terminal className="h-3.5 w-3.5 text-accent" />
                        <span>SDK Sandbox</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleOpenResumeFromSheet}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-hairline bg-surface px-3 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-accent-border hover:text-accent"
                      >
                        <FileText className="h-3.5 w-3.5 text-accent" />
                        <span>View Resume</span>
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-hairline pt-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {SHEET_SOCIALS.map(({ label, tag, href, icon: Icon }) => (
                          <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            title={label}
                            className={`inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-hairline bg-surface text-ink-secondary transition-colors hover:border-accent-border hover:text-accent ${
                              tag ? 'px-2 font-mono text-[10px]' : 'w-8'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                            {tag && <span>{tag}</span>}
                          </a>
                        ))}
                      </div>
                      <span className="font-mono text-[10px] text-ink-muted">
                        esc to close
                      </span>
                    </div>
                  </div>
                </motion.nav>
              </>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-hairline bg-canvas/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          {/* Identity + Live Section Path */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="inline-flex cursor-pointer items-center rounded-lg border border-hairline bg-surface px-2.5 py-1.5 transition-colors hover:border-accent-border focus:outline-none"
              aria-label="Scroll to top"
            >
              <BrandMark />
            </button>
            <div
              className="hidden max-w-[130px] items-center gap-1 overflow-hidden font-mono text-[11px] text-ink-muted sm:flex"
              aria-live="polite"
            >
              <span className="shrink-0 text-accent">~/</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={activeSection}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                  className="truncate text-ink-secondary"
                >
                  {activeSection}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop Links */}
          <nav
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className={`relative cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors xl:px-3 ${
                    isActive
                      ? 'text-ink'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-2.5 -bottom-[17px] h-[2px] rounded-full bg-accent xl:inset-x-3"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-hairline bg-surface px-2.5 py-1.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
              aria-label="Open command palette"
            >
              <Command className="h-3.5 w-3.5 text-accent" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="rounded bg-elevated px-1.5 py-0.5 text-[10px] text-ink-muted">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-hairline bg-surface text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
              aria-label={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 30, scale: 0.8 }}
                  transition={{ duration: 0.16 }}
                >
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4 text-accent" />
                  ) : (
                    <Moon className="h-4 w-4 text-accent" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border transition-colors lg:hidden ${
                mobileOpen
                  ? 'border-accent-border bg-accent-soft text-accent'
                  : 'border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink'
              }`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? 'close' : 'open'}
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                >
                  {mobileOpen ? (
                    <X className="h-4 w-4" />
                  ) : (
                    <Menu className="h-4 w-4" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {mobileSheet}
    </>
  );
}
