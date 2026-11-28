import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import BrandMark from './BrandMark';
import { useTheme } from '../context/ThemeContext';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface NavProps {
  onOpenPalette: () => void;
}

const NAV_LINKS = [
  { id: 'projects', label: 'Projects' },
  { id: 'contributions', label: 'Contributions' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contacts', label: 'Contact' },
];

export default function Nav({ onOpenPalette }: NavProps) {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const lockUntilRef = useRef<number>(0);

  useEffect(() => {
    const ids = [
      'home',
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

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
    lockUntilRef.current = Date.now() + 650;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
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
        <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" aria-label="Primary">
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
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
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
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-hairline bg-surface text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-t border-hairline bg-surface lg:hidden"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col gap-1 px-5 py-3">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-elevated text-accent'
                        : 'text-ink-secondary hover:bg-elevated/60 hover:text-ink'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
