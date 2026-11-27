export type ProjectVisualType = 'kafka-sdk';

interface ProjectVisualProps {
  type: ProjectVisualType;
}

export default function ProjectVisual({ type }: ProjectVisualProps) {
  void type;
  return (
    <div className="bg-blueprint-grid flex h-full w-full flex-col justify-between bg-canvas p-4 font-mono text-[10px] text-ink select-none sm:p-5">
      <div className="flex items-center justify-between border-b border-hairline pb-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="font-display text-xs font-semibold text-ink">
            kafka-logger · SDK
          </span>
        </div>
        <span className="rounded border border-accent-border bg-accent-soft px-1.5 py-0.5 text-[9px] text-accent">
          PAYLOAD BUILDER
        </span>
      </div>

      <div className="my-2 rounded-lg border border-hairline bg-surface p-3 text-[10px] leading-relaxed">
        <p className="text-ink-muted">{'// Standardized UPLB CLS event builder'}</p>
        <p className="mt-1">
          <span className="text-accent">KafkaLogger</span>
          <span className="text-ink-muted">::</span>
          <span className="text-ink">topic</span>
          <span className="text-ink-muted">(</span>
          <span className="text-accent">&apos;uplb.central.logs&apos;</span>
          <span className="text-ink-muted">)</span>
        </p>
        <p className="pl-3">
          <span className="text-ink-muted">-&gt;</span>
          <span className="text-ink">service</span>
          <span className="text-ink-muted">(</span>
          <span className="text-accent">&apos;cfnr-legacy&apos;</span>
          <span className="text-ink-muted">)</span>
        </p>
        <p className="pl-3">
          <span className="text-ink-muted">-&gt;</span>
          <span className="text-ink">payload</span>
          <span className="text-ink-muted">([</span>
          <span className="text-ink-secondary">&apos;action&apos; =&gt; &apos;approved&apos;</span>
          <span className="text-ink-muted">])</span>
        </p>
        <p className="pl-3">
          <span className="text-ink-muted">-&gt;</span>
          <span className="text-ink">build</span>
          <span className="text-ink-muted">();</span>
        </p>
      </div>

      <div className="flex items-center justify-between text-[9px] text-ink-muted">
        <span>PACKAGE: UPLB-DIC / KAFKA-LOGGER</span>
        <span className="text-accent">TYPED CONTRACT</span>
      </div>
    </div>
  );
}
