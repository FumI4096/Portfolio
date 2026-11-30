import { ArrowDownRight, FileText } from 'lucide-react';
import { FaBriefcase, FaGithub, FaLinkedin } from 'react-icons/fa';
import PipelineInspector from '../components/PipelineInspector';
import { FadeUp, MaskReveal } from '../components/MotionPrimitives';

interface HomeProps {
  onOpenResume: () => void;
  onOpenPalette: () => void;
}

const SOCIALS = [
  {
    label: 'GitHub (Personal)',
    shortLabel: 'Personal',
    href: 'https://github.com/FumI4096',
    icon: FaGithub,
  },
  {
    label: 'GitHub (UPLB)',
    shortLabel: 'UPLB',
    href: 'https://github.com/mimon-112',
    icon: FaGithub,
  },
  {
    label: 'LinkedIn',
    shortLabel: 'LinkedIn',
    href: 'https://www.linkedin.com/in/seimon-elias-maiquez-3159602b1/',
    icon: FaLinkedin,
  },
  {
    label: 'JobStreet',
    shortLabel: 'JobStreet',
    href: 'https://ph.jobstreet.com/profiles/seimonelias-maiquez-55hrpd28kq',
    icon: FaBriefcase,
  },
];

const METRICS = [
  {
    label: 'Current Role',
    value: 'UPLB DIC · Programmer',
    detail: 'CFNR Legacy, UPLB CLS & kafka-logger',
  },
  {
    label: 'CLS Telemetry',
    value: '21K+ Logs',
    detail: 'Ingested via Kafka & mimon/kafka-logger',
  },
  {
    label: 'Shipped Systems',
    value: '09 Projects',
    detail: 'Enterprise MIS, SDKs & Full-Stack',
  },
  {
    label: 'Verified Credentials',
    value: '08 Certifications',
    detail: 'Certiport, Cisco & System Design',
  },
];

export default function Home({ onOpenResume, onOpenPalette }: HomeProps) {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative pt-14 pb-20 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          {/* Editorial Intro Column */}
          <div className="flex flex-col">
            <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]">
              <MaskReveal delay={0.08}>Seimon Elias</MaskReveal>
              <MaskReveal delay={0.16}>
                Maiquez<span className="text-accent">.</span>
              </MaskReveal>
            </h1>

            <FadeUp immediate delay={0.24}>
              <p className="mt-4 font-mono text-xs text-ink-muted sm:text-sm">
                Junior Software Engineer (Programmer) · Calauan, Laguna, Philippines
              </p>
            </FadeUp>

            <FadeUp immediate delay={0.3}>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                I engineer reliable full-stack applications and event-driven backends—from
                building Kafka payload pipelines, RustFS file ingestion, and institutional
                MIS platforms at{' '}
                <span className="font-medium text-ink">UPLB DIC</span> to shipping AI-assisted
                web and mobile tools.
              </p>
            </FadeUp>

            {/* Primary Actions */}
            <FadeUp immediate delay={0.36}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-ink px-4 py-2.5 font-mono text-xs font-medium text-canvas transition-opacity hover:opacity-85"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-hairline bg-surface px-4 py-2.5 font-mono text-xs font-medium text-ink transition-colors hover:border-hairline-strong hover:bg-elevated"
                >
                  <FileText className="h-3.5 w-3.5 text-accent" />
                  <span>View Resume</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenPalette}
                  className="hidden cursor-pointer items-center gap-1.5 px-2 py-2 font-mono text-[11px] text-ink-muted transition-colors hover:text-ink sm:inline-flex"
                >
                  <span>Press</span>
                  <kbd className="rounded border border-hairline bg-surface px-1.5 py-0.5 text-[10px] text-ink-secondary">
                    ⌘K
                  </kbd>
                </button>
              </div>
            </FadeUp>

            {/* Social Links */}
            <FadeUp immediate delay={0.42}>
              <div className="mt-8 flex items-center gap-4 border-t border-hairline pt-6">
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Links
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {SOCIALS.map(({ label, shortLabel, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-surface px-2.5 py-2 font-mono text-[11px] text-ink-secondary transition-colors hover:border-accent-border hover:text-accent"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{shortLabel}</span>
                    </a>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Signature Interactive Centerpiece */}
          <FadeUp immediate delay={0.2}>
            <PipelineInspector />
          </FadeUp>
        </div>

        {/* Hairline Engineering Snapshot Strip */}
        <FadeUp immediate delay={0.45}>
          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {METRICS.map((item) => (
              <div key={item.label} className="bg-surface px-5 py-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-base font-semibold text-ink">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-ink-secondary">{item.detail}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
