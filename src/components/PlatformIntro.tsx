"use client";

import { motion } from "framer-motion";
import {
  Eye,
  Shield,
  FileCheck,
  Check,
  Activity,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";
import { platformIntroContent } from "../data/platformIntro";

// ── Compliance ticker ─────────────────────────────────────────────
function ComplianceTicker() {
  const unit =
    "ISO/IEC 42001  ·  SOC 2 Type II  ·  GDPR  ·  EU AI Act  ·  NIST AI RMF  ·  HIPAA  ·  California AI Regs  ·  CCPA";
  const repeated = Array(6).fill(unit).join("  ·  ");

  return (
    <div className="overflow-hidden rounded-xl border border-border/50 bg-muted/30 dark:bg-muted/10">
      <div className="flex whitespace-nowrap">
        <motion.div
          className="flex shrink-0"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        >
          {[0, 1].map((copy) => (
            <span
              key={copy}
              className="inline-block py-3 px-6 text-xs font-semibold text-muted-foreground/50 tracking-wide"
            >
              {repeated}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// ── Monitor mini-visual: live agent discovery feed ────────────────
function MonitorMiniVisual() {
  const feed = [
    { name: "GPT-4 Sales Agent", color: "#3b82f6" },
    { name: "Claude Support Bot", color: "#8b5cf6" },
    { name: "Gemini Data Pipeline", color: "#10b981" },
  ];
  return (
    <div className="rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-500/15 p-3 mb-5">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] font-bold text-blue-600/70 dark:text-blue-400/60 uppercase tracking-wider">
          Live Discovery Feed
        </span>
        <motion.span
          className="text-[11px] font-bold tabular-nums text-blue-600 dark:text-blue-400"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          47 agents
        </motion.span>
      </div>
      <div className="space-y-1.5">
        {feed.map((ev, i) => (
          <motion.div
            key={ev.name}
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 + i * 0.12 }}
            className="flex items-center gap-2"
          >
            <motion.div
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: ev.color, boxShadow: `0 0 5px ${ev.color}60` }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
            />
            <span className="text-xs font-medium text-foreground flex-1 truncate">
              {ev.name}
            </span>
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ── Enforce mini-visual: threat intercept ────────────────────────
function EnforceMiniVisual() {
  const threats = [
    {
      label: "PII exposure",
      badge: "blocked",
      badgeClass:
        "text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/20",
    },
    {
      label: "Bias detected",
      badge: "flagged",
      badgeClass:
        "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
    },
    {
      label: "Unsafe action",
      badge: "prevented",
      badgeClass:
        "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    },
  ];
  return (
    <div className="rounded-xl bg-violet-50/70 dark:bg-violet-950/30 border border-violet-200/60 dark:border-violet-500/15 p-3 mb-5">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] font-bold text-violet-600/70 dark:text-violet-400/60 uppercase tracking-wider">
          Threat Intercept
        </span>
        <motion.span
          className="text-[11px] font-bold tabular-nums text-violet-600 dark:text-violet-400"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          312 blocked
        </motion.span>
      </div>
      <div className="space-y-1.5">
        {threats.map((t, i) => (
          <motion.div
            key={t.label}
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 + i * 0.12 }}
            className="flex items-center gap-2"
          >
            <AlertTriangle className="w-3 h-3 text-red-400/80 flex-shrink-0" />
            <span className="text-xs text-foreground flex-1">{t.label}</span>
            <span
              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full border ${t.badgeClass}`}
            >
              {t.badge}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ── Prove mini-visual: audit trail ───────────────────────────────
function ProveMiniVisual() {
  const traces = [
    { id: "#4821", action: "Decision logged" },
    { id: "#4820", action: "Policy applied" },
    { id: "#4819", action: "Evidence stored" },
  ];
  return (
    <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-500/15 p-3 mb-5">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] font-bold text-emerald-600/70 dark:text-emerald-400/60 uppercase tracking-wider">
          Audit Trail
        </span>
        <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
          100% traceable
        </span>
      </div>
      <div className="space-y-1.5">
        {traces.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 + i * 0.12 }}
            className="flex items-center gap-2"
          >
            <Activity className="w-3 h-3 text-emerald-500/70 flex-shrink-0" />
            <span className="text-[11px] font-mono text-muted-foreground/60 flex-shrink-0">
              {t.id}
            </span>
            <span className="text-xs text-foreground flex-1">{t.action}</span>
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ── Pillar config ─────────────────────────────────────────────────
const pillars = [
  {
    id: "monitor",
    step: "01",
    icon: Eye,
    title: "Monitor",
    tagline: "See everything that's running",
    metric: "47 agents active",
    metricColor: "text-blue-600 dark:text-blue-400",
    MiniVisual: MonitorMiniVisual,
    items: [
      { label: "Sales Agent discovered", icon: "dot" as const },
      { label: "Data Agent traced", icon: "dot" as const },
      { label: "Code Agent monitored", icon: "dot" as const },
    ],
    color: {
      text: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-200 dark:border-blue-500/20",
      hoverBorder: "hover:border-blue-400/50 dark:hover:border-blue-500/40",
      dot: "#3b82f6",
      accentBar: "from-blue-500 via-blue-400 to-transparent",
      itemBg:
        "bg-blue-50/80 dark:bg-blue-500/10 border-blue-200/60 dark:border-blue-500/15",
      itemDot: "bg-blue-500",
      glow: "from-blue-500/10 to-transparent",
      stepNum: "text-blue-500/[0.07] dark:text-blue-500/[0.06]",
    },
    flowLabel: "live telemetry",
    flowDotColor: "bg-blue-400/40",
    flowTextColor: "text-blue-500/40 dark:text-blue-400/40",
  },
  {
    id: "enforce",
    step: "02",
    icon: Shield,
    title: "Enforce",
    tagline: "Block threats in real time",
    metric: "0 incidents passed",
    metricColor: "text-violet-600 dark:text-violet-400",
    MiniVisual: EnforceMiniVisual,
    items: [
      { label: "PII exposure → blocked", icon: "check" as const },
      { label: "Bias detected → flagged", icon: "check" as const },
      { label: "Unsafe action → prevented", icon: "check" as const },
    ],
    color: {
      text: "text-violet-600 dark:text-violet-400",
      bg: "bg-violet-500/10",
      border: "border-violet-200 dark:border-violet-500/20",
      hoverBorder: "hover:border-violet-400/50 dark:hover:border-violet-500/40",
      dot: "#8b5cf6",
      accentBar: "from-violet-500 via-violet-400 to-transparent",
      itemBg:
        "bg-violet-50/80 dark:bg-violet-500/10 border-violet-200/60 dark:border-violet-500/15",
      itemDot: "bg-violet-500",
      glow: "from-violet-500/10 to-transparent",
      stepNum: "text-violet-500/[0.07] dark:text-violet-500/[0.06]",
    },
    flowLabel: "evidence signals",
    flowDotColor: "bg-violet-400/40",
    flowTextColor: "text-violet-500/40 dark:text-violet-400/40",
  },
  {
    id: "prove",
    step: "03",
    icon: FileCheck,
    title: "Prove",
    tagline: "Audit-ready evidence on demand",
    metric: "8,941 decisions traced",
    metricColor: "text-emerald-600 dark:text-emerald-400",
    MiniVisual: ProveMiniVisual,
    items: [
      { label: "Decision #4821 traceable", icon: "activity" as const },
      { label: "Policy applied — logged", icon: "activity" as const },
      { label: "Compliance evidence ready", icon: "activity" as const },
    ],
    color: {
      text: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-200 dark:border-emerald-500/20",
      hoverBorder: "hover:border-emerald-400/50 dark:hover:border-emerald-500/40",
      dot: "#10b981",
      accentBar: "from-emerald-500 via-emerald-400 to-transparent",
      itemBg:
        "bg-emerald-50/80 dark:bg-emerald-500/10 border-emerald-200/60 dark:border-emerald-500/15",
      itemDot: "bg-emerald-500",
      glow: "from-emerald-500/10 to-transparent",
      stepNum: "text-emerald-500/[0.07] dark:text-emerald-500/[0.06]",
    },
    flowLabel: "",
    flowDotColor: "",
    flowTextColor: "",
  },
] as const;

// ── Labeled flow arrow between cards ─────────────────────────────
function FlowArrow({
  label,
  dotColor,
  textColor,
}: {
  label: string;
  dotColor: string;
  textColor: string;
}) {
  return (
    <div className="hidden lg:flex flex-col items-center justify-center gap-1.5 px-1 z-10 flex-shrink-0 w-16">
      <div className="flex items-center gap-0.5">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className={`w-1.5 h-1.5 rounded-full ${dotColor}`}
            animate={{ opacity: [0.2, 0.9, 0.2], scale: [0.8, 1.15, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.25 }}
          />
        ))}
        <ChevronRight className={`w-4 h-4 ${textColor} ml-0.5`} />
      </div>
      {label && (
        <span
          className={`text-[9px] font-semibold ${textColor} whitespace-nowrap tracking-wider uppercase`}
        >
          {label}
        </span>
      )}
    </div>
  );
}

// ── Single pillar card ────────────────────────────────────────────
function PillarCard({
  pillar,
  index,
}: {
  pillar: (typeof pillars)[number];
  index: number;
}) {
  const Icon = pillar.icon;
  const MiniVisual = pillar.MiniVisual;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: 0.1 + index * 0.12 }}
      className={`group relative flex flex-col rounded-2xl border ${pillar.color.border} ${pillar.color.hoverBorder} bg-card overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/25 cursor-default h-full`}
    >
      {/* Gradient accent bar */}
      <div
        className={`h-[3px] w-full bg-gradient-to-r ${pillar.color.accentBar}`}
      />

      {/* Ambient top glow */}
      <div
        className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${pillar.color.glow} pointer-events-none`}
      />

      {/* Large decorative step number */}
      <div
        className={`absolute top-2 right-3 text-[80px] font-black leading-none pointer-events-none select-none ${pillar.color.stepNum}`}
        aria-hidden="true"
      >
        {pillar.step}
      </div>

      {/* Card body */}
      <div className="relative z-10 p-6 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between mb-1">
          <div className="flex items-center gap-3">
            <motion.div
              className={`w-10 h-10 rounded-xl ${pillar.color.bg} flex items-center justify-center flex-shrink-0`}
              whileHover={{ rotate: 8, scale: 1.06 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Icon className={`w-5 h-5 ${pillar.color.text}`} />
            </motion.div>
            <h3 className={`text-xl font-bold ${pillar.color.text} leading-tight`}>
              {pillar.title}
            </h3>
          </div>

        </div>

        {/* Tagline */}
        <p className="text-sm text-muted-foreground mb-5 pl-[52px]">
          {pillar.tagline}
        </p>

        {/* Mini dashboard visual */}
        <MiniVisual />

        {/* Status item rows */}
        <div className="space-y-2 flex-1">
          {pillar.items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1 + i * 0.07 }}
              className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 ${pillar.color.itemBg} relative overflow-hidden`}
            >
              {item.icon === "dot" && (
                <motion.div
                  className={`w-2 h-2 rounded-full ${pillar.color.itemDot} flex-shrink-0`}
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                />
              )}
              {item.icon === "check" && (
                <Check
                  className={`w-3.5 h-3.5 ${pillar.color.text} flex-shrink-0`}
                />
              )}
              {item.icon === "activity" && (
                <Activity
                  className={`w-3.5 h-3.5 ${pillar.color.text} flex-shrink-0`}
                />
              )}
              <span className="text-sm font-medium text-foreground">
                {item.label}
              </span>
              {/* Scanning sweep animation */}
              <motion.div
                className="absolute bottom-0 left-0 h-[1px] rounded-full pointer-events-none"
                style={{
                  background: `linear-gradient(90deg, transparent, ${pillar.color.dot}50, transparent)`,
                  width: "60%",
                }}
                animate={{ x: ["-100%", "250%"] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.6,
                  ease: "linear",
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom metric footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.55 + index * 0.1 }}
          className="mt-5 pt-4 border-t border-border/50 flex items-center justify-between"
        >
          <span className="text-xs text-muted-foreground/50 font-medium">
            Platform metric
          </span>
          <motion.span
            className={`text-xs font-bold tabular-nums ${pillar.metricColor}`}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
          >
            {pillar.metric}
          </motion.span>
        </motion.div>
      </div>

      {/* Subtle dot-grid background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.025] dark:opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${pillar.id}`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${pillar.id})`} />
      </svg>
    </motion.div>
  );
}

// ── Section-level live stats pills ───────────────────────────────
const sectionStats = [
  {
    value: "47",
    label: "Agents monitored",
    dot: "bg-blue-500",
    border: "border-blue-500/15",
    bg: "bg-blue-500/5 dark:bg-blue-500/10",
    color: "text-blue-600 dark:text-blue-400",
  },
  {
    value: "312",
    label: "Threats blocked",
    dot: "bg-violet-500",
    border: "border-violet-500/15",
    bg: "bg-violet-500/5 dark:bg-violet-500/10",
    color: "text-violet-600 dark:text-violet-400",
  },
  {
    value: "8,941",
    label: "Decisions traced",
    dot: "bg-emerald-500",
    border: "border-emerald-500/15",
    bg: "bg-emerald-500/5 dark:bg-emerald-500/10",
    color: "text-emerald-600 dark:text-emerald-400",
  },
];

// ── Main export ───────────────────────────────────────────────────
export function PlatformIntro() {
  return (
    <section
      id="pillars"
      className="scroll-mt-72 py-20 md:py-28 bg-muted/30 dark:bg-muted/10 relative overflow-hidden"
    >
      {/* Section ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_40%_at_50%_0%,rgba(99,102,241,0.06),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Header ──────────────────────────────────────────── */}
        <div className="text-center mb-10 max-w-3xl mx-auto space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              The Solution
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-foreground leading-[1.15]"
          >
            {platformIntroContent.header.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            {platformIntroContent.header.description}
          </motion.p>
        </div>

        {/* ── Three pillar cards with flow arrows ──────────────── */}
        <div className="flex flex-col lg:flex-row items-stretch gap-5 lg:gap-2 mb-10">
          {pillars.map((pillar, index) => (
            <div key={pillar.id} className="contents">
              <div className="flex-1 min-w-0">
                <PillarCard pillar={pillar} index={index} />
              </div>
              {index < pillars.length - 1 && (
                <FlowArrow
                  label={pillar.flowLabel}
                  dotColor={pillar.flowDotColor}
                  textColor={pillar.flowTextColor}
                />
              )}
            </div>
          ))}
        </div>

        {/* ── Compliance ticker ────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-2.5"
        >
          <p className="text-center text-[11px] font-semibold text-muted-foreground/40 uppercase tracking-widest">
            Compliance Frameworks
          </p>
          <ComplianceTicker />
        </motion.div>

      </div>
    </section>
  );
}
