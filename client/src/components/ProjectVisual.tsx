export type ProjectVisualType = 'kafka-sdk' | 'kafka-filter';

interface ProjectVisualProps {
  type: ProjectVisualType;
}

export default function ProjectVisual({ type }: ProjectVisualProps) {
  if (type === 'kafka-filter') {
    return (
      <div className="bg-blueprint-grid flex h-full w-full flex-col justify-between bg-canvas p-4 font-mono text-[10px] text-ink select-none sm:p-5">
        <div className="flex items-center justify-between border-b border-hairline pb-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="font-display text-xs font-semibold text-ink">
              mimon/kafka-filter
            </span>
          </div>
          <span className="rounded border border-accent-border bg-accent-soft px-1.5 py-0.5 text-[9px] text-accent">
            FILAMENT v3–v5 PLUGIN
          </span>
        </div>

        <div className="my-2 rounded-lg border border-hairline bg-surface p-3 text-[10px] leading-relaxed">
          <p className="text-ink-muted">$ composer require mimon/kafka-filter</p>
          <p className="mt-2">
            <span className="text-ink-secondary">$filtered</span>
            <span className="text-ink-muted"> = </span>
            <span className="text-accent">KafkaFilter</span>
            <span className="text-ink-muted">::</span>
            <span className="text-ink">apply</span>
            <span className="text-ink-muted">(</span>
            <span className="text-ink-secondary">$topic, $payload</span>
            <span className="text-ink-muted">);</span>
          </p>
          <p className="mt-1">
            <span className="text-accent">FilterableKafkaConsumer</span>
            <span className="text-ink-muted">::</span>
            <span className="text-ink">wrap</span>
            <span className="text-ink-muted">(</span>
            <span className="text-ink-secondary">$handler</span>
            <span className="text-ink-muted">);</span>
          </p>
        </div>

        <div className="flex items-center justify-between text-[9px] text-ink-muted">
          <span>ROW PREDICATES &amp; FIELD PROJECTION</span>
          <span className="text-accent">LARAVEL · KAFKA</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-blueprint-grid flex h-full w-full flex-col justify-between bg-canvas p-4 font-mono text-[10px] text-ink select-none sm:p-5">
      <div className="flex items-center justify-between border-b border-hairline pb-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="font-display text-xs font-semibold text-ink">
            mimon/kafka-logger
          </span>
        </div>
        <span className="rounded border border-accent-border bg-accent-soft px-1.5 py-0.5 text-[9px] text-accent">
          PACKAGIST SDK
        </span>
      </div>

      <div className="my-2 rounded-lg border border-hairline bg-surface p-3 text-[10px] leading-relaxed">
        <p className="text-ink-muted">$ composer require mimon/kafka-logger</p>
        <p className="mt-2">
          <span className="text-accent">KafkaLogger</span>
          <span className="text-ink-muted">::</span>
          <span className="text-ink">event</span>
          <span className="text-ink-muted">(</span>
          <span className="text-accent">&apos;FSR_CERTIFIED&apos;</span>
          <span className="text-ink-muted">)</span>
        </p>
        <p className="pl-3">
          <span className="text-ink-muted">-&gt;</span>
          <span className="text-ink">message</span>
          <span className="text-ink-muted">(</span>
          <span className="text-ink-secondary">&apos;Workload approved&apos;</span>
          <span className="text-ink-muted">)</span>
        </p>
        <p className="pl-3">
          <span className="text-ink-muted">-&gt;</span>
          <span className="text-ink">info</span>
          <span className="text-ink-muted">()-&gt;</span>
          <span className="text-ink">send</span>
          <span className="text-ink-muted">();</span>
        </p>
      </div>

      <div className="flex items-center justify-between text-[9px] text-ink-muted">
        <span>PAYLOAD BUILDER &amp; SCHEMA VALIDATOR</span>
        <span className="text-accent">MIT · COMPOSER</span>
      </div>
    </div>
  );
}
