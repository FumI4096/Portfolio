import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  Code2,
  Pause,
  Play,
} from 'lucide-react';
import {
  AudienceMode,
  ConnectorShape,
  PIPELINE_SCENARIOS,
} from '../assets/constants/pipelineScenarios';
import { EDITORIAL_EASE, FadeUp } from './MotionPrimitives';

function TierConnector({
  shape,
  label,
  animateFlow,
}: {
  shape: ConnectorShape;
  label: string;
  animateFlow: boolean;
}) {
  return (
    <div className="pointer-events-none relative z-10 -my-2.5 flex h-16 w-full items-center justify-center sm:-my-3 sm:h-[68px]">
      {/* Desktop / Tablet SVG Directional Arrows attached directly to block edges */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 68"
        className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
        preserveAspectRatio="none"
      >
        {shape === 'right-drop' && (
          <>
            <path
              d="M 300 0 L 300 34 L 200 34 L 200 62"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <polygon points="196,60 204,60 200,67" fill="var(--accent)" fillOpacity="0.85" />
            {animateFlow && (
              <motion.circle
                r="2.8"
                fill="var(--accent)"
                initial={{ cx: 300, cy: 2, opacity: 0 }}
                animate={{
                  cx: [300, 300, 200, 200],
                  cy: [2, 34, 34, 62],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 1.7,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  repeatDelay: 0.6,
                }}
              />
            )}
          </>
        )}

        {shape === 'bus-fan-out-3' && (
          <>
            {/* Center trunk + 3 clean fan-out branches */}
            <path
              d="M 200 0 L 200 62"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <path
              d="M 200 34 L 66 34 L 66 62"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <path
              d="M 200 34 L 334 34 L 334 62"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <polygon points="62,60 70,60 66,67" fill="var(--accent)" fillOpacity="0.85" />
            <polygon points="196,60 204,60 200,67" fill="var(--accent)" fillOpacity="0.85" />
            <polygon points="330,60 338,60 334,67" fill="var(--accent)" fillOpacity="0.85" />

            {animateFlow && (
              <>
                <motion.circle
                  r="2.6"
                  fill="var(--accent)"
                  initial={{ cx: 200, cy: 2, opacity: 0 }}
                  animate={{
                    cx: [200, 200, 66, 66],
                    cy: [2, 34, 34, 62],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    repeatDelay: 0.5,
                  }}
                />
                <motion.circle
                  r="2.6"
                  fill="var(--accent)"
                  initial={{ cx: 200, cy: 2, opacity: 0 }}
                  animate={{ cy: [2, 62], opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 1.3,
                    delay: 0.4,
                    repeat: Infinity,
                    ease: 'linear',
                    repeatDelay: 0.9,
                  }}
                />
                <motion.circle
                  r="2.6"
                  fill="var(--accent)"
                  initial={{ cx: 200, cy: 2, opacity: 0 }}
                  animate={{
                    cx: [200, 200, 334, 334],
                    cy: [2, 34, 34, 62],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 1.8,
                    delay: 0.75,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    repeatDelay: 0.5,
                  }}
                />
              </>
            )}
          </>
        )}

        {shape === 'fan-in-2' && (
          <>
            <path
              d="M 100 0 L 100 62"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <path
              d="M 300 0 L 300 34 L 116 34 L 116 62"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <polygon points="96,60 104,60 100,67" fill="var(--accent)" fillOpacity="0.85" />
            <polygon points="112,60 120,60 116,67" fill="var(--accent)" fillOpacity="0.85" />

            {animateFlow && (
              <>
                <motion.circle
                  r="2.6"
                  fill="var(--accent)"
                  initial={{ cx: 100, cy: 2, opacity: 0 }}
                  animate={{ cy: [2, 62], opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 1.3,
                    repeat: Infinity,
                    ease: 'linear',
                    repeatDelay: 0.8,
                  }}
                />
                <motion.circle
                  r="2.6"
                  fill="var(--accent)"
                  initial={{ cx: 300, cy: 2, opacity: 0 }}
                  animate={{
                    cx: [300, 300, 116, 116],
                    cy: [2, 34, 34, 62],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 1.85,
                    delay: 0.45,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    repeatDelay: 0.5,
                  }}
                />
              </>
            )}
          </>
        )}

        {shape === 'split-2' && (
          <>
            <path
              d="M 100 0 L 100 62"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <path
              d="M 300 0 L 300 62"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <polygon points="96,60 104,60 100,67" fill="var(--accent)" fillOpacity="0.85" />
            <polygon points="296,60 304,60 300,67" fill="var(--accent)" fillOpacity="0.85" />

            {animateFlow && (
              <>
                <motion.circle
                  r="2.6"
                  fill="var(--accent)"
                  initial={{ cx: 100, cy: 2, opacity: 0 }}
                  animate={{ cy: [2, 62], opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 1.3,
                    delay: 0.2,
                    repeat: Infinity,
                    ease: 'linear',
                    repeatDelay: 0.8,
                  }}
                />
                <motion.circle
                  r="2.6"
                  fill="var(--accent)"
                  initial={{ cx: 300, cy: 2, opacity: 0 }}
                  animate={{ cy: [2, 62], opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 1.3,
                    delay: 0.7,
                    repeat: Infinity,
                    ease: 'linear',
                    repeatDelay: 0.8,
                  }}
                />
              </>
            )}
          </>
        )}
      </svg>

      {/* Mobile vertical spine + directional arrowhead */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 flex -translate-x-1/2 flex-col items-center sm:hidden"
      >
        <span className="w-px flex-1 bg-accent/45" />
        <span className="h-0 w-0 border-x-[4px] border-t-[6px] border-x-transparent border-t-accent/80" />
      </div>

      {/* Plain-English Flow Label Pill */}
      <span className="relative z-20 rounded-full border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary shadow-xs">
        {label}
      </span>
    </div>
  );
}

export default function PipelineInspector() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState(
    PIPELINE_SCENARIOS[0].defaultNodeId
  );
  const [audienceMode, setAudienceMode] = useState<AudienceMode>('plain');
  const [isPlaying, setIsPlaying] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  const scenario = PIPELINE_SCENARIOS[scenarioIdx];
  const allNodes = scenario.tiers.flatMap((t) => t.nodes);
  const activeNode =
    allNodes.find((n) => n.id === selectedNodeId) ?? allNodes[0];
  const animateFlow = isPlaying && !prefersReducedMotion;

  const handleScenarioChange = (idx: number) => {
    setScenarioIdx(idx);
    setSelectedNodeId(PIPELINE_SCENARIOS[idx].defaultNodeId);
  };

  const ActiveIcon = activeNode.icon;

  return (
    <section id="architecture" className="border-t border-hairline py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeUp>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            System Architecture
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Simple Walkthrough
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
            How my systems move, validate, and store real data—explained visually
          </p>
        </FadeUp>

        <FadeUp delay={0.08}>
          <div className="mt-8 w-full overflow-hidden rounded-2xl border border-hairline bg-surface">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  {animateFlow && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                  High-Level Design
                </span>
              </div>

              <div className="flex items-center gap-1">
                {PIPELINE_SCENARIOS.map((item, idx) => {
                  const active = idx === scenarioIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleScenarioChange(idx)}
                      className={`relative cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        active
                          ? 'text-ink'
                          : 'text-ink-muted hover:text-ink-secondary'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hld-scenario-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-md border border-hairline-strong bg-elevated"
                        />
                      )}
                      <span className="relative z-10">{item.tab}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2-Column Side-by-Side Workspace (Desktop) / Stacked (Mobile & Tablet) */}
            <div className="grid grid-cols-1 divide-y divide-hairline lg:grid-cols-[1.35fr_0.95fr] lg:divide-x lg:divide-y-0">
              {/* Left: Layered HLD Canvas */}
              <div className="bg-blueprint-grid relative min-w-0 px-4 py-5 sm:px-6 sm:py-6">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display text-sm leading-snug font-semibold text-ink">
                      {scenario.title}
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-ink-muted">
                      Click any block to see how it works
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-hairline bg-surface/90 px-2.5 py-1 font-mono text-[11px] text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
                    aria-pressed={!isPlaying}
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3 w-3 text-accent" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 text-accent" />
                        <span>Live</span>
                      </>
                    )}
                  </button>
                </div>

                {/* 3 Architectural Swimlane Tiers */}
                <div className="flex flex-col">
                  {scenario.tiers.map((tier, tierIdx) => (
                    <div key={`${scenario.id}-${tier.layout}-${tierIdx}`}>
                      <div className="rounded-xl border border-dashed border-hairline bg-canvas/40 p-2.5 sm:p-3">
                        {/* Tier Layout: Full-Width Event Highway Bus */}
                        {tier.layout === 'bus' &&
                          tier.nodes[0] &&
                          (() => {
                            const node = tier.nodes[0];
                            const Icon = node.icon;
                            const selected = node.id === activeNode.id;
                            return (
                              <button
                                type="button"
                                onClick={() => setSelectedNodeId(node.id)}
                                className={`group relative z-20 flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 ${
                                  selected
                                    ? 'border-accent bg-surface shadow-[0_0_0_1px_var(--accent-border)]'
                                    : 'border-accent-border/60 bg-surface/95 hover:border-accent'
                                }`}
                              >
                                <div className="flex min-w-0 items-center gap-3">
                                  <span
                                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                      selected
                                        ? 'border-accent-border bg-accent-soft text-accent'
                                        : 'border-hairline bg-elevated text-accent'
                                    }`}
                                  >
                                    <Icon className="h-4 w-4" />
                                  </span>
                                  <div className="min-w-0">
                                    <p className="truncate font-display text-[13px] font-semibold text-ink">
                                      {node.label}
                                    </p>
                                    <p className="truncate text-[11px] text-ink-secondary">
                                      {node.sublabel}
                                    </p>
                                  </div>
                                </div>

                                <div
                                  className="hidden shrink-0 items-center gap-1 sm:flex"
                                  aria-hidden="true"
                                >
                                  {[0, 1, 2].map((dot) => (
                                    <motion.span
                                      key={dot}
                                      className="h-1.5 w-1.5 rounded-full bg-accent"
                                      animate={
                                        animateFlow
                                          ? {
                                              opacity: [0.25, 1, 0.25],
                                              scale: [0.85, 1.1, 0.85],
                                            }
                                          : { opacity: 0.45 }
                                      }
                                      transition={{
                                        duration: 1.2,
                                        delay: dot * 0.22,
                                        repeat: Infinity,
                                        ease: 'easeInOut',
                                      }}
                                    />
                                  ))}
                                </div>
                              </button>
                            );
                          })()}

                        {/* Tier Layout: 2 Horizontally Linked Boxes (A -> B or A <-> B) */}
                        {tier.layout === 'pair-linked' && (
                          <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_auto_1fr] sm:gap-3">
                            {tier.nodes.map((node, nodeIdx) => {
                              const Icon = node.icon;
                              const selected = node.id === activeNode.id;
                              return (
                                <div key={node.id} className="contents">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedNodeId(node.id)}
                                    className={`group relative z-20 flex min-w-0 cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all duration-200 ${
                                      selected
                                        ? 'border-accent bg-surface shadow-[0_0_0_1px_var(--accent-border)]'
                                        : 'border-hairline bg-surface/95 hover:border-hairline-strong'
                                    }`}
                                  >
                                    <span
                                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                        selected
                                          ? 'border-accent-border bg-accent-soft text-accent'
                                          : 'border-hairline bg-elevated text-ink-secondary group-hover:text-accent'
                                      }`}
                                    >
                                      <Icon className="h-4 w-4" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                      <p className="truncate font-display text-[13px] font-semibold text-ink">
                                        {node.label}
                                      </p>
                                      <p className="truncate font-mono text-[10.5px] text-ink-secondary">
                                        {node.sublabel}
                                      </p>
                                    </div>
                                  </button>

                                  {nodeIdx === 0 && (
                                    <div className="relative z-20 flex items-center justify-center gap-1 px-1 py-0.5 sm:flex-col sm:py-0">
                                      {tier.bidirectional ? (
                                        <ArrowLeftRight className="h-3.5 w-3.5 text-accent" />
                                      ) : (
                                        <ArrowRight className="h-3.5 w-3.5 rotate-90 text-accent sm:rotate-0" />
                                      )}
                                      {tier.linkLabel && (
                                        <span className="font-mono text-[9.5px] whitespace-nowrap text-ink-muted">
                                          {tier.linkLabel}
                                        </span>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* Tier Layout: 2 Independent Side-by-Side Boxes */}
                        {tier.layout === 'pair' && (
                          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {tier.nodes.map((node) => {
                              const Icon = node.icon;
                              const selected = node.id === activeNode.id;
                              return (
                                <button
                                  key={node.id}
                                  type="button"
                                  onClick={() => setSelectedNodeId(node.id)}
                                  className={`group relative z-20 flex min-w-0 cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all duration-200 ${
                                    selected
                                      ? 'border-accent bg-surface shadow-[0_0_0_1px_var(--accent-border)]'
                                      : 'border-hairline bg-surface/95 hover:border-hairline-strong'
                                  }`}
                                >
                                  <span
                                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                      selected
                                        ? 'border-accent-border bg-accent-soft text-accent'
                                        : 'border-hairline bg-elevated text-ink-secondary group-hover:text-accent'
                                    }`}
                                  >
                                    <Icon className="h-4 w-4" />
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <p className="truncate font-display text-[13px] font-semibold text-ink">
                                      {node.label}
                                    </p>
                                    <p className="truncate font-mono text-[10.5px] text-ink-secondary">
                                      {node.sublabel}
                                    </p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* Tier Layout: 3-Column Fan-Out Storage / Outcomes */}
                        {tier.layout === 'triple' && (
                          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                            {tier.nodes.map((node) => {
                              const Icon = node.icon;
                              const selected = node.id === activeNode.id;
                              return (
                                <button
                                  key={node.id}
                                  type="button"
                                  onClick={() => setSelectedNodeId(node.id)}
                                  className={`group relative z-20 flex min-w-0 cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all duration-200 sm:flex-col sm:items-start sm:gap-1.5 ${
                                    selected
                                      ? 'border-accent bg-surface shadow-[0_0_0_1px_var(--accent-border)]'
                                      : 'border-hairline bg-surface/95 hover:border-hairline-strong'
                                  }`}
                                >
                                  <span
                                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                      selected
                                        ? 'border-accent-border bg-accent-soft text-accent'
                                        : 'border-hairline bg-elevated text-ink-secondary group-hover:text-accent'
                                    }`}
                                  >
                                    <Icon className="h-3.5 w-3.5" />
                                  </span>
                                  <div className="min-w-0 w-full">
                                    <p className="truncate font-display text-[12.5px] font-semibold text-ink">
                                      {node.label}
                                    </p>
                                    <p className="truncate font-mono text-[10px] text-ink-secondary">
                                      {node.sublabel}
                                    </p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Inter-Tier Animated Directional Connector */}
                      {tierIdx < 2 && (
                        <TierConnector
                          shape={scenario.connectors[tierIdx].shape}
                          label={scenario.connectors[tierIdx].label}
                          animateFlow={animateFlow}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Dual Audience Explanation Panel (Plain English | Tech Spec) */}
              <div className="flex min-w-0 flex-col bg-elevated/45 px-5 py-5 sm:px-6 sm:py-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <ActiveIcon className="h-4 w-4 shrink-0 text-accent" />
                    <span className="truncate font-display text-sm font-semibold text-ink">
                      {activeNode.label}
                    </span>
                  </div>

                  {/* Audience Switcher */}
                  <div className="inline-flex rounded-lg border border-hairline bg-surface p-0.5">
                    {(
                      [
                        { id: 'plain', label: 'Plain English' },
                        { id: 'tech', label: 'Tech Spec' },
                      ] as const
                    ).map((mode) => {
                      const active = audienceMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setAudienceMode(mode.id)}
                          className={`relative cursor-pointer rounded-md px-2.5 py-1 font-mono text-[10.5px] transition-colors ${
                            active
                              ? 'text-ink'
                              : 'text-ink-muted hover:text-ink-secondary'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="hld-audience-pill"
                              transition={{
                                type: 'spring',
                                stiffness: 380,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-md border border-hairline-strong bg-elevated"
                            />
                          )}
                          <span className="relative z-10">{mode.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {audienceMode === 'plain' ? (
                    <motion.div
                      key={`${scenario.id}-${activeNode.id}-plain`}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className="mt-4 flex flex-1 flex-col gap-3.5"
                    >
                      <p className="text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
                        {activeNode.plainWhat}
                      </p>

                      <div className="flex items-start gap-2 rounded-lg border border-accent-border/60 bg-accent-soft/60 px-3 py-2 text-xs text-ink">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                        <p className="leading-relaxed">
                          <span className="font-medium">Why it matters: </span>
                          <span className="text-ink-secondary">
                            {activeNode.plainImpact}
                          </span>
                        </p>
                      </div>

                      <p className="mt-auto border-t border-hairline pt-3 font-mono text-[11px] text-ink-muted">
                        {activeNode.flowNote}
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`${scenario.id}-${activeNode.id}-tech`}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className="mt-4 flex flex-1 flex-col"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Code2 className="h-3.5 w-3.5 text-accent" />
                        {activeNode.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
                        {activeNode.techSummary}
                      </p>

                      <pre className="mt-3.5 w-full overflow-x-auto rounded-xl border border-hairline bg-canvas p-3.5 font-mono text-[11px] leading-relaxed text-ink-secondary">
                        {`{`}
                        {Object.entries(activeNode.payload).map(
                          ([k, v], i, arr) => (
                            <span key={k} className="block pl-3">
                              <span className="text-ink-muted">
                                &quot;{k}&quot;
                              </span>
                              :{' '}
                              <span
                                className={
                                  typeof v === 'string'
                                    ? 'text-accent'
                                    : 'text-ink'
                                }
                              >
                                {typeof v === 'string' ? `"${v}"` : String(v)}
                              </span>
                              {i < arr.length - 1 ? ',' : ''}
                            </span>
                          )
                        )}
                        {`}`}
                      </pre>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
