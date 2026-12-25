import { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  FileText,
  Loader2,
  MapPin,
  Send,
} from 'lucide-react';
import { sendContactMessage } from '../services/api';
import { FadeUp } from '../components/MotionPrimitives';
import { useTheme } from '../context/ThemeContext';

interface ContactsProps {
  onOpenResume: () => void;
}

const DIRECT_CHANNELS = [
  {
    id: 'github',
    label: 'GitHub (Personal)',
    href: 'https://github.com/FumI4096',
  },
  {
    id: 'github-uplb',
    label: 'GitHub (UPLB)',
    href: 'https://github.com/mimon-112',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/seimon-elias-maiquez-3159602b1/',
  },
  {
    id: 'jobstreet',
    label: 'JobStreet',
    href: 'https://ph.jobstreet.com/profiles/seimonelias-maiquez-55hrpd28kq',
  },
  {
    id: 'huggingface',
    label: 'Hugging Face',
    href: 'https://huggingface.co/Fumiipo2',
  },
];

function getPhilippineTime(): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Manila',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'UTC+8';
  }
}

export default function Contacts({ onOpenResume }: ContactsProps) {
  const { theme } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [localTime, setLocalTime] = useState<string>(getPhilippineTime);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLocalTime(getPhilippineTime());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleCopy = (id: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      toast.error('Please fill in all fields.', { autoClose: 2200 });
      return;
    }

    if (!isValidEmail(email)) {
      toast.error('Please enter a valid email address.', { autoClose: 2200 });
      return;
    }

    if (message.trim().length < 10) {
      toast.error('Message must be at least 10 characters.', { autoClose: 2200 });
      return;
    }

    setSubmitting(true);
    try {
      await toast.promise(sendContactMessage({ name, email, subject, message }), {
        pending: 'Sending message...',
        success: {
          render() {
            setName('');
            setEmail('');
            setSubject('');
            setMessage('');
            return 'Message sent successfully!';
          },
        },
        error: 'Failed to send message. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors duration-150 focus:border-accent focus:outline-none';

  return (
    <section id="contacts" className="border-t border-hairline py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeUp>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            06 / Contact
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-2 max-w-lg text-sm text-ink-secondary">
            Open to backend, full-stack engineering roles, technical collaborations, and
            systems architecture discussions.
          </p>
        </FadeUp>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: Minimalist Telemetry & Direct Channels (Replaces Legacy SVGs) */}
          <FadeUp delay={0.05} className="flex flex-col gap-4">
            <div className="rounded-xl border border-hairline bg-surface p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-ink">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  <span>Available for select opportunities</span>
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-hairline pt-4 sm:grid-cols-2">
                <div className="rounded-lg border border-hairline bg-elevated/60 p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    <MapPin className="h-3 w-3 text-accent" />
                    <span>Location</span>
                  </div>
                  <p className="mt-1 font-display text-sm font-medium text-ink">
                    Calauan, Laguna, PH
                  </p>
                </div>

                <div className="rounded-lg border border-hairline bg-elevated/60 p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    <Clock className="h-3 w-3 text-accent" />
                    <span>Local Time (UTC+8)</span>
                  </div>
                  <p className="mt-1 font-mono text-sm font-medium text-ink tabular-nums">
                    {localTime}
                  </p>
                </div>
              </div>

              {/* Direct Links */}
              <div className="mt-5 border-t border-hairline pt-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Direct Channels
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  {DIRECT_CHANNELS.map((ch) => (
                    <div
                      key={ch.id}
                      className="flex items-center justify-between rounded-lg border border-hairline bg-canvas px-3 py-2 transition-colors hover:border-hairline-strong"
                    >
                      <a
                        href={ch.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-w-0 flex-1 items-center pr-2"
                      >
                        <span className="font-display text-xs font-medium text-ink transition-colors group-hover:text-accent">
                          {ch.label}
                        </span>
                      </a>
                      <div className="flex items-center gap-1 border-l border-hairline pl-2">
                        <button
                          type="button"
                          onClick={() => handleCopy(ch.id, ch.href)}
                          className="cursor-pointer rounded p-1 text-ink-muted transition-colors hover:text-accent"
                          aria-label={`Copy ${ch.label} link`}
                          title={`Copy ${ch.label} link`}
                        >
                          {copiedId === ch.id ? (
                            <Check className="h-3.5 w-3.5 text-accent" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <a
                          href={ch.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded p-1 text-ink-muted transition-colors hover:text-ink"
                          aria-label={`Open ${ch.label}`}
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenResume}
                className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-hairline bg-elevated px-4 py-2.5 font-mono text-xs font-medium text-ink transition-colors hover:border-accent-border hover:text-accent"
              >
                <FileText className="h-3.5 w-3.5 text-accent" />
                <span>Inspect or Download Resume PDF</span>
              </button>
            </div>
          </FadeUp>

          {/* Right: Clean Minimalist Contact Form */}
          <FadeUp delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 rounded-xl border border-hairline bg-surface p-5 sm:p-6"
              noValidate
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Project inquiry, collaboration, or opportunity"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about what you're building or how I can help..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="mt-1 flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] text-ink-muted">
                  Typically responds within 24h
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-ink px-5 py-2.5 font-mono text-xs font-medium text-canvas transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </FadeUp>
        </div>

        <ToastContainer
          position="top-right"
          style={{ top: '4.75rem' }}
          closeButton={false}
          theme={theme === 'dark' ? 'dark' : 'light'}
        />
      </div>
    </section>
  );
}
