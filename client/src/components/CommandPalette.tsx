import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { projects, ProjectProps } from '../assets/constants/projects';
import { useTheme } from '../context/ThemeContext';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectProps) => void;
  onOpenResume: () => void;
}

interface PaletteItem {
  id: string;
  group: 'Navigate' | 'Case Studies' | 'Actions';
  label: string;
  hint?: string;
  keywords: string;
  icon: 'nav' | 'project' | 'resume' | 'theme' | 'copy';
  action: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onSelectProject,
  onOpenResume,
}: CommandPaletteProps) {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const navigateTo = useCallback(
    (sectionId: string) => {
      onClose();
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [onClose]
  );

  const copyValue = useCallback(
    (id: string, value: string) => {
      navigator.clipboard?.writeText(value).catch(() => {});
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId(null);
        onClose();
      }, 650);
    },
    [onClose]
  );

  const items = useMemo<PaletteItem[]>(() => {
    const navItems: PaletteItem[] = [
      {
        id: 'nav-home',
        group: 'Navigate',
        label: 'Home & Overview',
        hint: '#home',
        keywords: 'home hero top overview',
        icon: 'nav',
        action: () => navigateTo('home'),
      },
      {
        id: 'nav-architecture',
        group: 'Navigate',
        label: 'High-Level Design Diagrams',
        hint: '#architecture',
        keywords: 'hld architecture blueprint diagram system design kafka cls cfnr kiddoreads',
        icon: 'nav',
        action: () => navigateTo('architecture'),
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Selected Projects',
        hint: '#projects',
        keywords: 'projects work portfolio case studies',
        icon: 'nav',
        action: () => navigateTo('projects'),
      },
      {
        id: 'nav-sdk',
        group: 'Navigate',
        label: 'mimon/kafka-logger Live Sandbox',
        hint: '#sdk',
        keywords: 'sdk sandbox playground kafka logger validator php json',
        icon: 'nav',
        action: () => navigateTo('sdk'),
      },
      {
        id: 'nav-contributions',
        group: 'Navigate',
        label: 'UPLB DIC Contributions & PRs',
        hint: '#contributions',
        keywords: 'github contributions pr pull request filament insights salarydocs fork uplb dic team',
        icon: 'nav',
        action: () => navigateTo('contributions'),
      },
      {
        id: 'nav-experience',
        group: 'Navigate',
        label: 'Experience Timeline',
        hint: '#experience',
        keywords: 'experience uplb dic dict certicode career',
        icon: 'nav',
        action: () => navigateTo('experience'),
      },
      {
        id: 'nav-stack',
        group: 'Navigate',
        label: 'Technical Stack',
        hint: '#stack',
        keywords: 'stack skills languages tools',
        icon: 'nav',
        action: () => navigateTo('stack'),
      },
      {
        id: 'nav-credentials',
        group: 'Navigate',
        label: 'Verified Credentials',
        hint: '#credentials',
        keywords: 'certificates credentials badges certiport cisco udemy',
        icon: 'nav',
        action: () => navigateTo('credentials'),
      },
      {
        id: 'nav-contacts',
        group: 'Navigate',
        label: 'Get in Touch',
        hint: '#contacts',
        keywords: 'contact message email social',
        icon: 'nav',
        action: () => navigateTo('contacts'),
      },
    ];

    const projectItems: PaletteItem[] = projects.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Case Studies',
      label: project.title,
      hint: `${project.category} · ${project.year}`,
      keywords: `${project.title} ${project.category} ${project.stack.map((s) => s.label).join(' ')}`,
      icon: 'project',
      action: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    const actionItems: PaletteItem[] = [
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'View Resume PDF',
        hint: 'ATS PDF',
        keywords: 'resume cv pdf download',
        icon: 'resume',
        action: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'action-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: theme === 'dark' ? 'Light' : 'Dark',
        keywords: 'theme dark light mode appearance toggle',
        icon: 'theme',
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'action-github',
        group: 'Actions',
        label: 'Copy Personal GitHub URL',
        hint: 'GitHub · Personal',
        keywords: 'github personal code copy link social fumi4096',
        icon: 'copy',
        action: () => copyValue('action-github', 'https://github.com/FumI4096'),
      },
      {
        id: 'action-github-uplb',
        group: 'Actions',
        label: 'Copy UPLB GitHub URL',
        hint: 'GitHub · UPLB',
        keywords: 'github uplb dic work code copy link social mimon-112',
        icon: 'copy',
        action: () => copyValue('action-github-uplb', 'https://github.com/mimon-112'),
      },
      {
        id: 'action-linkedin',
        group: 'Actions',
        label: 'Copy LinkedIn Profile URL',
        hint: 'LinkedIn',
        keywords: 'linkedin copy link social',
        icon: 'copy',
        action: () =>
          copyValue(
            'action-linkedin',
            'https://www.linkedin.com/in/seimon-elias-maiquez-3159602b1/'
          ),
      },
      {
        id: 'action-jobstreet',
        group: 'Actions',
        label: 'Copy JobStreet Profile URL',
        hint: 'JobStreet',
        keywords: 'jobstreet seek jobs resume career copy link social',
        icon: 'copy',
        action: () =>
          copyValue(
            'action-jobstreet',
            'https://ph.jobstreet.com/profiles/seimonelias-maiquez-55hrpd28kq'
          ),
      },
      {
        id: 'action-huggingface',
        group: 'Actions',
        label: 'Copy Hugging Face Profile URL',
        hint: 'Fumiipo2',
        keywords: 'huggingface hf ml models ai fumiipo2 copy link social',
        icon: 'copy',
        action: () =>
          copyValue('action-huggingface', 'https://huggingface.co/Fumiipo2'),
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [theme, onClose, onOpenResume, onSelectProject, toggleTheme, navigateTo, copyValue]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = filtered[activeIndex];
        if (chosen) chosen.action();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  const grouped = useMemo(() => {
    const groups: { name: PaletteItem['group']; items: PaletteItem[] }[] = [];
    const order: PaletteItem['group'][] = ['Navigate', 'Case Studies', 'Actions'];
    for (const name of order) {
      const subset = filtered.filter((i) => i.group === name);
      if (subset.length) groups.push({ name, items: subset });
    }
    return groups;
  }, [filtered]);

  const renderIcon = (item: PaletteItem) => {
    if (copiedId === item.id) return <Check className="h-4 w-4 text-accent" />;
    switch (item.icon) {
      case 'nav':
        return <ArrowRight className="h-4 w-4 text-ink-muted" />;
      case 'project':
        return <FolderGit2 className="h-4 w-4 text-accent" />;
      case 'resume':
        return <FileText className="h-4 w-4 text-accent" />;
      case 'theme':
        return theme === 'dark' ? (
          <Sun className="h-4 w-4 text-accent" />
        ) : (
          <Moon className="h-4 w-4 text-accent" />
        );
      case 'copy':
        return <Copy className="h-4 w-4 text-ink-muted" />;
      default:
        return <Code2 className="h-4 w-4 text-ink-muted" />;
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-hairline-strong bg-surface shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-hairline px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-ink-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, or action..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-md p-1 text-ink-muted transition-colors hover:bg-elevated hover:text-ink"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <p className="py-10 text-center font-mono text-xs text-ink-muted">
                  No matching commands for &quot;{query}&quot;
                </p>
              ) : (
                grouped.map((group) => (
                  <div key={group.name} className="mb-2 last:mb-0">
                    <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {group.name}
                    </p>
                    <div className="flex flex-col gap-0.5">
                      {group.items.map((item) => {
                        const flatIdx = filtered.indexOf(item);
                        const isActive = flatIdx === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(flatIdx)}
                            onClick={item.action}
                            className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                              isActive
                                ? 'bg-elevated text-ink'
                                : 'text-ink-secondary hover:bg-elevated/60 hover:text-ink'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 truncate">
                              {renderIcon(item)}
                              <span className="truncate font-medium">
                                {copiedId === item.id ? 'Copied to clipboard' : item.label}
                              </span>
                            </span>
                            {item.hint && (
                              <span className="ml-3 shrink-0 font-mono text-[11px] text-ink-muted">
                                {item.hint}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-hairline bg-elevated/40 px-4 py-2 font-mono text-[11px] text-ink-muted">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
              </div>
              <span>esc close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
