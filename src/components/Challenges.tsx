"use client";

import { motion } from "framer-motion";
import { Building2, BarChart2, Cloud, Database, KeyRound, Mail, FolderOpen, AlertTriangle, type LucideIcon } from "lucide-react";
import { siteContent } from "../data/content";

function ProblemVisual() {
  const apps: { label: string; icon: LucideIcon; delay: number }[] = [
    { label: "CRM System", icon: Building2, delay: 0 },
    { label: "Data Platform", icon: BarChart2, delay: 0.15 },
    { label: "Cloud Storage", icon: Cloud, delay: 0.3 },
  ];
  const agents = [
    { label: "Sales Agent", color: "#ef4444", delay: 0 },
    { label: "Data Agent", color: "#f59e0b", delay: 0.3 },
    { label: "Code Agent", color: "#ef4444", delay: 0.6 },
  ];
  const resources: { label: string; icon: LucideIcon; delay: number }[] = [
    { label: "Database", icon: Database, delay: 0 },
    { label: "Credentials", icon: KeyRound, delay: 0.2 },
    { label: "Email", icon: Mail, delay: 0.4 },
    { label: "Files", icon: FolderOpen, delay: 0.6 },
  ];
  return (
    <div className="relative w-full max-w-lg mx-auto select-none">
      {/* Unmonitored badge */}
      <motion.div className="text-center mb-4" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-red-100 text-red-600 border border-red-300 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20">
          <motion.span className="w-1.5 h-1.5 rounded-full bg-red-500" animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }} />
          Unmonitored AI Activity
        </span>
      </motion.div>

      {/* Applications / Systems */}
      <div className="grid grid-cols-3 gap-2.5 mb-3">
        {apps.map((app, i) => (
          <motion.div key={app.label} initial={{ opacity: 0, y: -8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.1 }}
            className="flex flex-col items-center gap-1.5 bg-muted/60 border border-border/60 rounded-xl px-3 py-2.5">
            <app.icon className="w-5 h-5 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground text-center leading-tight">{app.label}</span>
          </motion.div>
        ))}
      </div>

      {/* Arrow down */}
      <div className="flex justify-center mb-2">
        <div className="flex flex-col items-center gap-0.5">
          {[0,1,2].map(i => (
            <motion.div key={i} className="w-[2px] h-1.5 bg-muted-foreground/30 rounded-full"
              animate={{ opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }} />
          ))}
        </div>
      </div>

      {/* Agents */}
      <div className="space-y-2.5 mb-3">
        {agents.map((agent, i) => (
          <motion.div key={agent.label} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.1 }}
            className="flex items-center gap-3 bg-card border border-red-200 dark:border-red-500/20 rounded-xl px-4 py-3 relative overflow-hidden">
            <motion.div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: agent.color, boxShadow: `0 0 8px ${agent.color}` }}
              animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 2, repeat: Infinity, delay: agent.delay }} />
            <span className="text-sm font-medium text-foreground">{agent.label}</span>
            <motion.div className="ml-auto flex items-center flex-shrink-0"
              animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }}><AlertTriangle className="w-4 h-4 text-red-500" /></motion.div>
            <motion.div className="absolute bottom-0 left-0 h-[2px] rounded-full" style={{ background: `linear-gradient(90deg, transparent, ${agent.color}60, transparent)`, width: "70%" }}
              animate={{ x: ["-100%", "200%"] }} transition={{ duration: 2.5, repeat: Infinity, delay: agent.delay, ease: "linear" }} />
          </motion.div>
        ))}
      </div>

      {/* Arrow */}
      <div className="flex justify-center mb-2">
        <div className="flex flex-col items-center gap-0.5">
          {[0,1,2].map(i => (
            <motion.div key={i} className="w-[2px] h-2 bg-red-500/40 rounded-full"
              animate={{ opacity: [0.2, 0.8, 0.2] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }} />
          ))}
        </div>
      </div>

      {/* Resources */}
      <div className="grid grid-cols-2 gap-2.5">
        {resources.map((res, i) => (
          <motion.div key={res.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.1 }}
            className="flex items-center gap-2.5 bg-red-50 border border-red-200 dark:bg-red-500/5 dark:border-red-500/15 rounded-xl px-4 py-3">
            <res.icon className="w-5 h-5 text-red-400 dark:text-red-500/70" />
            <span className="text-sm font-medium text-foreground">{res.label}</span>
            <motion.span className="ml-auto text-[10px] text-red-500" animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity, delay: res.delay }}>●</motion.span>
          </motion.div>
        ))}
      </div>

      {/* "You can't govern" callout */}
      <motion.div className="mt-4" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.9 }}>
        <div className="bg-red-50 border border-red-200 dark:bg-red-500/5 dark:border-red-500/15 rounded-xl px-4 py-3.5 flex items-center gap-3">
          <motion.div className="w-2.5 h-2.5 rounded-full bg-red-500 flex-shrink-0"
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 1.5, repeat: Infinity }} />
          <p className="text-sm font-bold text-foreground">{siteContent.challenges.bottomLine}</p>
        </div>
      </motion.div>

      {/* No oversight label */}
      <motion.div className="mt-3 text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.0 }}>
        <span className="text-[11px] text-red-500 font-semibold italic">No visibility. No control. No audit trail.</span>
      </motion.div>
    </div>
  );
}


export function Challenges() {
  return (
    <section className="py-16 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT column: ProblemVisual */}
          <div className="lg:sticky lg:top-24 order-2 lg:order-1">
            <ProblemVisual />
          </div>

          {/* RIGHT column: all text content */}
          <div className="order-1 lg:order-2">
            {/* ── PROBLEM SECTION ── */}
            <div className="mb-8 space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-red-500/10 text-red-500 border border-red-500/20 mb-4">
                  <motion.span
                    className="w-1.5 h-1.5 rounded-full bg-red-500"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  The Problem
                </span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="text-4xl md:text-5xl font-bold text-foreground leading-tight"
              >
                {siteContent.challenges.title}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg text-muted-foreground leading-relaxed max-w-xl"
              >
                {siteContent.challenges.subtitle}
              </motion.p>
            </div>

            {/* ── AGITATION SECTION: The Visibility Gap ── */}
            <div className="mt-4 mb-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-6"
              >
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                  {siteContent.challenges.agitationTitle}
                </h3>
              </motion.div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
