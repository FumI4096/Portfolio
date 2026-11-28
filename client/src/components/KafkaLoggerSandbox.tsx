import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  FileJson,
  Send,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import {
  APP_CODES,
  buildClsPayload,
  buildPhpSnippet,
  COMPONENT_SUBSYSTEMS,
  ComponentSubsystem,
  getTopicForEnv,
  LOG_LEVELS,
  LogEnvironment,
  LogLevel,
  SANDBOX_PRESETS,
  SandboxState,
  validateClsContract,
} from '../utils/kafkaLoggerSchema';
import { EDITORIAL_EASE, FadeUp } from './MotionPrimitives';

const FIXED_TIMESTAMP = '2026-11-28T08:15:00+08:00';

export default function KafkaLoggerSandbox() {
  const [state, setState] = useState<SandboxState>(SANDBOX_PRESETS[0].state);
  const [activePresetId, setActivePresetId] = useState<string>(SANDBOX_PRESETS[0].id);
  const [activeOutput, setActiveOutput] = useState<'php' | 'json'>('json');
  const [copiedKey, setCopiedKey] = useState<'php' | 'json' | 'composer' | null>(null);
  const [dispatchReceipt, setDispatchReceipt] = useState<string | null>(null);

  const phpCode = useMemo(() => buildPhpSnippet(state), [state]);
  const payloadObj = useMemo(
    () => buildClsPayload(state, FIXED_TIMESTAMP),
    [state]
  );
  const jsonCode = useMemo(() => JSON.stringify(payloadObj, null, 2), [payloadObj]);
  const validation = useMemo(
    () => validateClsContract(state, jsonCode),
    [state, jsonCode]
  );

  const applyPreset = (presetId: string) => {
    const found = SANDBOX_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setState(found.state);
    setActivePresetId(found.id);
    setDispatchReceipt(null);
  };

  const triggerInvalidDemo = () => {
    setActivePresetId('invalid');
    setDispatchReceipt(null);
    setState((prev) => ({
      ...prev,
      eventType: 'fsrCreatedInvalid',
      actorRole: 'admin user',
    }));
  };

  const updateField = <K extends keyof SandboxState>(key: K, value: SandboxState[K]) => {
    setActivePresetId('custom');
    setDispatchReceipt(null);
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const handleCopy = (key: 'php' | 'json' | 'composer', text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  const handleSimulateDispatch = () => {
    if (!validation.valid) {
      setDispatchReceipt('BLOCKED · Fix schema violations before Kafka publish');
      return;
    }
    const topic = getTopicForEnv(state.environment);
    setDispatchReceipt(`ACK=ALL · Published ${validation.bytes} B → ${topic}`);
    window.setTimeout(() => setDispatchReceipt(null), 3200);
  };

  const levelBadgeClass = (level: LogLevel, selected: boolean) => {
    if (!selected) {
      return 'border-hairline bg-canvas text-ink-muted hover:border-hairline-strong hover:text-ink-secondary';
    }
    if (level === 'ERROR' || level === 'CRITICAL') {
      return 'border-red-500/40 bg-red-500/10 text-red-400';
    }
    if (level === 'WARNING') {
      return 'border-amber-500/40 bg-amber-500/10 text-amber-400';
    }
    return 'border-accent-border bg-accent-soft text-accent';
  };

  return (
    <section id="sdk" className="border-t border-hairline py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeUp>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                SDK Playground · Published on Packagist
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                mimon/kafka-logger
              </h2>
              <p className="mt-2 max-w-xl text-sm text-ink-secondary">
                Test the real Laravel fluent builder and Enterprise CLS schema validator
                live. Try switching presets or clicking <span className="font-mono text-ink">Test Invalid</span> to
                see contract enforcement in action.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  handleCopy('composer', 'composer require mimon/kafka-logger')
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-hairline bg-surface px-3 py-2 font-mono text-xs text-ink-secondary transition-colors hover:border-accent-border hover:text-ink"
              >
                <Terminal className="h-3.5 w-3.5 text-accent" />
                <span>composer require mimon/kafka-logger</span>
                {copiedKey === 'composer' ? (
                  <Check className="h-3.5 w-3.5 text-accent" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-ink-muted" />
                )}
              </button>

              <a
                href="https://packagist.org/packages/mimon/kafka-logger"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-hairline bg-surface px-3 py-2 font-mono text-xs text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
              >
                <span>Packagist</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </FadeUp>

        <FadeUp delay={0.08}>
          <div className="mt-8 overflow-hidden rounded-2xl border border-hairline bg-surface">
            {/* Toolbar: Presets & Schema Status */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-4 py-3 sm:px-5">
              <div className="flex flex-wrap items-center gap-1.5">
                {SANDBOX_PRESETS.map((preset) => {
                  const active = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset.id)}
                      className={`relative cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        active
                          ? 'text-ink'
                          : 'text-ink-muted hover:text-ink-secondary'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="sdk-preset-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-md border border-hairline-strong bg-elevated"
                        />
                      )}
                      <span className="relative z-10">{preset.label}</span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={triggerInvalidDemo}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    activePresetId === 'invalid'
                      ? 'border-red-500/40 bg-red-500/10 text-red-400'
                      : 'border-hairline bg-canvas text-ink-muted hover:border-red-500/30 hover:text-red-400'
                  }`}
                >
                  <ShieldAlert className="h-3 w-3" />
                  <span>Test Invalid</span>
                </button>
              </div>

              {/* Real-time Validator Status Badge */}
              <div className="flex items-center gap-2.5 font-mono text-[11px]">
                <span className="text-ink-muted tabular-nums">
                  {validation.bytes} B / 900 KB
                </span>
                {validation.valid ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 text-accent">
                    <CheckCircle2 className="h-3 w-3" />
                    <span>CONTRACT VALID</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/40 bg-red-500/10 px-2.5 py-0.5 text-red-400">
                    <AlertTriangle className="h-3 w-3" />
                    <span>{validation.issues.length} SCHEMA ERROR</span>
                  </span>
                )}
              </div>
            </div>

            {/* 2-Column Interactive Workspace */}
            <div className="grid grid-cols-1 divide-y divide-hairline lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              {/* Left: Builder Controls */}
              <div className="flex min-w-0 flex-col gap-4 p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label
                      htmlFor="sdk-event-type"
                      className="mb-1 block truncate font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                    >
                      event() · UPPER_SNAKE
                    </label>
                    <input
                      id="sdk-event-type"
                      type="text"
                      value={state.eventType}
                      onChange={(e) => updateField('eventType', e.target.value)}
                      className={`w-full rounded-lg border bg-canvas px-3 py-2 font-mono text-xs text-ink focus:outline-none ${
                        validation.issues.some((i) => i.field === 'event.type')
                          ? 'border-red-500/60 focus:border-red-400'
                          : 'border-hairline focus:border-accent'
                      }`}
                    />
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="sdk-actor-role"
                      className="mb-1 block truncate font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                    >
                      actor() Role
                    </label>
                    <input
                      id="sdk-actor-role"
                      type="text"
                      value={state.actorRole}
                      onChange={(e) => updateField('actorRole', e.target.value)}
                      className={`w-full rounded-lg border bg-canvas px-3 py-2 font-mono text-xs text-ink focus:outline-none ${
                        validation.issues.some((i) => i.field === 'actor.user_role')
                          ? 'border-red-500/60 focus:border-red-400'
                          : 'border-hairline focus:border-accent'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="sdk-message"
                    className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                  >
                    message()
                  </label>
                  <input
                    id="sdk-message"
                    type="text"
                    value={state.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    className={`w-full rounded-lg border bg-canvas px-3 py-2 text-xs text-ink focus:outline-none ${
                      validation.issues.some((i) => i.field === 'event.message')
                        ? 'border-red-500/60 focus:border-red-400'
                        : 'border-hairline focus:border-accent'
                    }`}
                  />
                </div>

                {/* LogLevel Selector */}
                <div>
                  <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    LogLevel Enum
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {LOG_LEVELS.map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => updateField('level', lvl)}
                        className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${levelBadgeClass(
                          lvl,
                          state.level === lvl
                        )}`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* AppCode, Environment & ComponentSubsystem */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label
                      htmlFor="sdk-app-code"
                      className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                    >
                      appCode()
                    </label>
                    <select
                      id="sdk-app-code"
                      value={state.appCode}
                      onChange={(e) => updateField('appCode', e.target.value)}
                      className="w-full cursor-pointer rounded-lg border border-hairline bg-canvas px-3 py-2 font-mono text-xs text-ink focus:border-accent focus:outline-none"
                    >
                      {APP_CODES.map((code) => (
                        <option key={code} value={code}>
                          {code}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="sdk-env"
                      className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                    >
                      environment()
                    </label>
                    <select
                      id="sdk-env"
                      value={state.environment}
                      onChange={(e) =>
                        updateField('environment', e.target.value as LogEnvironment)
                      }
                      className="w-full cursor-pointer rounded-lg border border-hairline bg-canvas px-3 py-2 font-mono text-xs text-ink focus:border-accent focus:outline-none"
                    >
                      <option value="LOCAL">LOCAL</option>
                      <option value="STAGING">STAGING</option>
                      <option value="PRODUCTION">PRODUCTION</option>
                    </select>
                  </div>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="sdk-component"
                    className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                  >
                    ComponentSubsystem
                  </label>
                  <select
                    id="sdk-component"
                    value={state.component}
                    onChange={(e) =>
                      updateField('component', e.target.value as ComponentSubsystem)
                    }
                    className="w-full cursor-pointer rounded-lg border border-hairline bg-canvas px-3 py-2 font-mono text-xs text-ink focus:border-accent focus:outline-none"
                  >
                    {COMPONENT_SUBSYSTEMS.map((comp) => (
                      <option key={comp} value={comp}>
                        {comp}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Exception Toggle & Simulated Dispatch */}
                <div className="mt-1 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                  <label className="inline-flex cursor-pointer items-center gap-2 font-mono text-xs text-ink-secondary">
                    <input
                      type="checkbox"
                      checked={state.includeException}
                      onChange={(e) =>
                        updateField('includeException', e.target.checked)
                      }
                      className="h-3.5 w-3.5 cursor-pointer accent-[var(--accent)]"
                    />
                    <span>withException($e)</span>
                  </label>

                  <button
                    type="button"
                    onClick={handleSimulateDispatch}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-opacity ${
                      validation.valid
                        ? 'bg-ink text-canvas hover:opacity-85'
                        : 'border border-red-500/40 bg-red-500/10 text-red-400'
                    }`}
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Simulate -&gt;send()</span>
                  </button>
                </div>

                {/* Validation Diagnostics / Dispatch Receipt */}
                <AnimatePresence mode="wait">
                  {!validation.valid ? (
                    <motion.div
                      key="issues"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                      className="rounded-lg border border-red-500/35 bg-red-500/10 p-3 font-mono text-[11px] text-red-400"
                    >
                      <p className="font-semibold">Schema Validator Rejected Payload:</p>
                      <ul className="mt-1.5 flex flex-col gap-1">
                        {validation.issues.map((issue) => (
                          <li key={issue.field}>
                            • <span className="text-ink">{issue.field}</span>: {issue.reason}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : dispatchReceipt ? (
                    <motion.div
                      key="receipt"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                      className="rounded-lg border border-accent-border bg-accent-soft px-3 py-2 font-mono text-[11px] text-accent"
                    >
                      {dispatchReceipt}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              {/* Right: Live PHP Builder & CLS JSON Contract Output */}
              <div className="flex min-w-0 flex-col bg-elevated/45">
                <div className="flex items-center justify-between border-b border-hairline px-4 py-2.5">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setActiveOutput('json')}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        activeOutput === 'json'
                          ? 'border border-hairline-strong bg-surface text-ink'
                          : 'text-ink-muted hover:text-ink-secondary'
                      }`}
                    >
                      <FileJson className="h-3.5 w-3.5 text-accent" />
                      <span>CLS JSON Contract</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveOutput('php')}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        activeOutput === 'php'
                          ? 'border border-hairline-strong bg-surface text-ink'
                          : 'text-ink-muted hover:text-ink-secondary'
                      }`}
                    >
                      <Code2 className="h-3.5 w-3.5 text-accent" />
                      <span>Laravel PHP Builder</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        activeOutput,
                        activeOutput === 'php' ? phpCode : jsonCode
                      )
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-secondary transition-colors hover:border-accent-border hover:text-accent"
                  >
                    {copiedKey === activeOutput ? (
                      <>
                        <Check className="h-3 w-3 text-accent" />
                        <span className="text-accent">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy {activeOutput.toUpperCase()}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="min-w-0 flex-1 overflow-hidden p-4 sm:p-5">
                  <AnimatePresence mode="wait">
                    <motion.pre
                      key={activeOutput}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                      className="max-h-[380px] w-full overflow-auto rounded-xl border border-hairline bg-canvas p-4 font-mono text-[11.5px] leading-relaxed text-ink-secondary"
                    >
                      <code>{activeOutput === 'php' ? phpCode : jsonCode}</code>
                    </motion.pre>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
