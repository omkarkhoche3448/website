"use client";

import { motion, type Variants } from "framer-motion";
import { siteContent } from "../data/content";
import {
  ArrowRight,
  CheckCircle2,
  Activity,
  Shield,
  Eye,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { Button } from "./ui/button";

const cubicBezier: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Animated flow connector between layers
function FlowConnector({
  delay,
  colorClass,
}: {
  delay: number;
  colorClass: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className="flex justify-center py-2"
    >
      <div className="flex flex-col items-center">
        {/* Animated flowing particles */}
        <div className="relative h-8 w-6 flex items-center justify-center">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className={`absolute w-1 h-1 rounded-full ${colorClass}`}
              animate={{
                y: [-8, 8],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut",
              }}
            />
          ))}
          {/* Static line */}
          <div
            className={`w-[1px] h-full ${colorClass} opacity-20 absolute`}
          />
        </div>
        <ChevronDown className={`w-3.5 h-3.5 ${colorClass.replace("bg-", "text-")} opacity-40 -mt-1`} />
      </div>
    </motion.div>
  );
}

// Animated product visualization — agent flow through ANTS control layer
function AgentFlowVisual() {
  const agents = [
    {
      label: "Sales Agent",
      dotBg: "bg-blue-500",
      accent: "border-l-blue-500",
    },
    {
      label: "Support Agent",
      dotBg: "bg-violet-500",
      accent: "border-l-violet-500",
    },
    {
      label: "Data Agent",
      dotBg: "bg-emerald-500",
      accent: "border-l-emerald-500",
    },
    {
      label: "Code Agent",
      dotBg: "bg-amber-500",
      accent: "border-l-amber-500",
    },
  ];

  const tickerEvents = [
    "PII detected",
    "Policy enforced",
    "Trace logged",
    "Bias flagged",
    "Agent traced",
    "Risk scored",
    "Drift detected",
  ];
  const tickerRepeated = Array(4).fill(tickerEvents).flat();

  return (
    <div className="relative w-full select-none">
      {/* ─── LAYER 1: INPUT SOURCES ─── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        {/* Source tags */}
        <div className="flex items-center justify-center gap-2 mb-3">
          {["Applications", "Systems", "Credentials"].map((label) => (
            <span
              key={label}
              className="inline-block px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-[10px] font-semibold text-slate-500 dark:text-slate-400 tracking-wider uppercase"
            >
              {label}
            </span>
          ))}
        </div>

        {/* Agent cards with colored left accent */}
        <div className="grid grid-cols-2 gap-2">
          {agents.map((agent, i) => (
            <motion.div
              key={agent.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.7 + i * 0.08,
                duration: 0.4,
                ease: cubicBezier,
              }}
              className={`rounded-lg border border-slate-200 dark:border-white/10 ${agent.accent} border-l-[3px] bg-white dark:bg-white/[0.04] px-3 py-2.5 flex items-center gap-2`}
            >
              <motion.div
                className={`w-2 h-2 rounded-full ${agent.dotBg} flex-shrink-0`}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
              <span className="text-[13px] font-medium text-slate-700 dark:text-slate-200 truncate">
                {agent.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ─── FLOW: Input → Control ─── */}
      <FlowConnector delay={1.2} colorClass="bg-blue-400" />

      {/* ─── LAYER 2: ANTS CONTROL LAYER (centerpiece) ─── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.7, ease: cubicBezier }}
        className="relative rounded-2xl border-2 border-blue-300 dark:border-blue-500/30 bg-gradient-to-br from-blue-50 via-indigo-50/60 to-violet-50/40 dark:from-blue-950/40 dark:via-indigo-950/30 dark:to-violet-950/20 p-4 overflow-hidden"
      >
        {/* Soft pulsing border glow */}
        <motion.div
          className="absolute inset-0 rounded-2xl border-2 border-blue-400/15 dark:border-blue-400/10 pointer-events-none"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Horizontal scan line */}
        <motion.div
          className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400/30 to-transparent pointer-events-none z-0"
          animate={{ top: ["10%", "90%", "10%"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Badge */}
        <div className="text-center mb-3 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/25">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-blue-500"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300 tracking-wider uppercase">
              ANTS Platform Runtime Control
            </span>
          </div>
        </div>

        {/* Three pillar engines */}
        <div className="grid grid-cols-3 gap-2 relative z-10">
          {[
            {
              icon: Eye,
              label: "Monitoring",
              color: "text-blue-600 dark:text-blue-400",
              bg: "bg-blue-100 dark:bg-blue-500/15",
              border: "border-blue-200 dark:border-blue-500/20",
            },
            {
              icon: Shield,
              label: "Policy Engine",
              color: "text-violet-600 dark:text-violet-400",
              bg: "bg-violet-100 dark:bg-violet-500/15",
              border: "border-violet-200 dark:border-violet-500/20",
            },
            {
              icon: Activity,
              label: "Evidence Drift",
              color: "text-emerald-600 dark:text-emerald-400",
              bg: "bg-emerald-100 dark:bg-emerald-500/15",
              border: "border-emerald-200 dark:border-emerald-500/20",
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6 + i * 0.1, duration: 0.5 }}
              className={`rounded-xl ${item.bg} border ${item.border} p-3 text-center`}
            >
              <item.icon className={`w-5 h-5 ${item.color} mx-auto mb-1`} />
              <div className={`text-[11px] font-bold ${item.color}`}>
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Live data stream — seamless ticker */}
        <div className="mt-2.5 rounded-lg bg-slate-100/80 dark:bg-black/20 border border-slate-200/60 dark:border-white/5 overflow-hidden relative z-10">
          <div className="flex whitespace-nowrap">
            <motion.div
              className="flex shrink-0"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[0, 1].map((copy) => (
                <span
                  key={copy}
                  className="inline-flex items-center gap-4 py-1.5 px-3"
                >
                  {tickerRepeated.map((event, i) => (
                    <span
                      key={`${copy}-${i}`}
                      className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <span
                        className={`w-1 h-1 rounded-full ${i % 3 === 0 ? "bg-blue-400" : i % 3 === 1 ? "bg-violet-400" : "bg-emerald-400"}`}
                      />
                      {event}
                    </span>
                  ))}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ─── FLOW: Control → Output ─── */}
      <FlowConnector delay={2.0} colorClass="bg-emerald-400" />

      {/* ─── LAYER 3: GOVERNED OUTPUT ─── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.1, duration: 0.5 }}
      >
        {/* Section label */}
        <div className="flex items-center gap-2 mb-3">
          <div className="h-[1px] flex-1 bg-emerald-200 dark:bg-emerald-500/15" />
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase">
            <ShieldCheck className="w-3 h-3" />
            Governed Output
          </span>
          <div className="h-[1px] flex-1 bg-emerald-200 dark:bg-emerald-500/15" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Security Teams" },
            { label: "Engineering" },
          ].map((out, i) => (
            <motion.div
              key={out.label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2 + i * 0.08, duration: 0.4 }}
              className="rounded-lg border border-emerald-200 dark:border-emerald-500/15 border-l-[3px] border-l-emerald-500 bg-emerald-50/50 dark:bg-emerald-500/[0.04] px-3 py-2.5 flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
              <span className="text-[13px] font-medium text-slate-700 dark:text-slate-200">
                {out.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  const handleScroll = (href: string) => (e: React.MouseEvent) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target)
        target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/5 to-background/20" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        {/* Two-column layout: text left, visual right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* LEFT: Text content */}
          <div className="space-y-4 lg:pt-4">
            {/* Target audience badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                <motion.span
                  className="w-1.5 h-1.5 rounded-full bg-blue-500"
                  animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                CTO & Security leaders
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7, ease: cubicBezier }}
              className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-foreground leading-[1.15] tracking-tight"
            >
              {siteContent.hero.title}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6, ease: cubicBezier }}
              className="text-base text-muted-foreground leading-relaxed max-w-lg"
            >
              {siteContent.hero.subtitle}
            </motion.p>

            {/* Bullet points */}
            <motion.ul
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className="space-y-2 pt-1"
            >
              {siteContent.hero.bullets.map((bullet, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.7 + i * 0.1,
                    duration: 0.5,
                    ease: cubicBezier,
                  }}
                  className="flex items-center gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  <span className="text-sm text-foreground font-medium">
                    {bullet}
                  </span>
                </motion.li>
              ))}
            </motion.ul>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 pt-1"
            >
              <Button
                className="!bg-blue-600 hover:!bg-blue-700 !text-white border-0 shadow-lg shadow-blue-600/25 text-sm font-semibold px-6 py-3 h-auto"
                asChild
              >
                <a href="#contact" onClick={handleScroll("#contact")}>
                  Contact Sales
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                variant="outline"
                className="border-border hover:bg-accent text-sm font-semibold px-6 py-3 h-auto"
                asChild
              >
                <a
                  href="https://app.agenticants.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start a Production Pilot
                </a>
              </Button>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-xs text-muted-foreground/60 font-medium tracking-wide"
            >
              {siteContent.hero.tagline}
            </motion.p>
          </div>

          {/* RIGHT: Animated product visualization */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: cubicBezier }}
            className="relative"
          >
            <AgentFlowVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
