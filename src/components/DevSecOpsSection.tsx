"use client";

import { motion } from "framer-motion";
import { Eye, Shield, Activity, FileText, Zap } from "lucide-react";

const principles = [
  {
    icon: Eye,
    title: "Visibility",
    description: "You must see what systems are doing.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    glowColor: "#3b82f6",
    delay: 0,
  },
  {
    icon: Shield,
    title: "Policy Enforcement",
    description: "Security rules must run automatically.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    glowColor: "#3b82f6",
    delay: 0.08,
  },
  {
    icon: Activity,
    title: "Continuous Monitoring",
    description: "Controls operate in production.",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    glowColor: "#10b981",
    delay: 0.16,
  },
  {
    icon: FileText,
    title: "Traceability",
    description: "Every action must be explainable.",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    glowColor: "#f59e0b",
    delay: 0.24,
  },
  {
    icon: Zap,
    title: "Automated Response",
    description: "Violations trigger enforcement.",
    color: "text-red-500",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    glowColor: "#ef4444",
    delay: 0.32,
  },
];

export function DevSecOpsSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/20 dark:bg-muted/5 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* LEFT column */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-500 border border-blue-500/20">
                <motion.span
                  className="w-1.5 h-1.5 rounded-full bg-blue-500"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                Trust &amp; Credibility
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="text-4xl md:text-5xl font-bold text-foreground leading-tight"
            >
              Designed Around DevSecOps Principles
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-muted-foreground leading-relaxed max-w-2xl"
            >
              ANTS was built around the same principles that transformed application security. These principles now apply to AI agents.
            </motion.p>

            {/* Bottom callout */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="bg-gradient-to-br from-blue-500/5 via-blue-500/5 to-background border border-blue-500/15 rounded-2xl p-6 relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 rounded-2xl border border-blue-500/10 pointer-events-none"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 3.5, repeat: Infinity }}
                />
                <p className="text-base font-semibold text-foreground relative z-10">
                  This allows your team to monitor behavior, enforce policies, and generate traceability{" "}
                  <span className="text-blue-500">without slowing development.</span>
                </p>
              </div>
            </motion.div>
          </div>

          {/* RIGHT column: vertical list of principle cards */}
          <div className="space-y-3 lg:sticky lg:top-24">
            {principles.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: p.delay }}
                className={`group relative bg-card border ${p.border} hover:shadow-lg rounded-2xl px-6 py-5 transition-all duration-300 overflow-hidden`}
              >
                {/* Background glow on hover */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl ${p.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                {/* Pulsing border glow */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl border ${p.border} pointer-events-none`}
                  animate={{ opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 3 + i * 0.3, repeat: Infinity }}
                />

                <div className="relative z-10 flex items-center gap-3">
                  {/* Icon */}
                  <div className={`w-10 h-10 rounded-xl ${p.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <motion.div
                      animate={{ rotate: [0, 8, -8, 0] }}
                      transition={{ duration: 5 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <p.icon className={`w-5 h-5 ${p.color}`} />
                    </motion.div>
                  </div>

                  {/* Title + description */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className={`text-base font-bold ${p.color}`}>{p.title}</h3>
                      <motion.span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: p.glowColor, boxShadow: `0 0 4px ${p.glowColor}` }}
                        animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                  </div>
                </div>

                {/* Bottom accent */}
                <motion.div
                  className={`absolute bottom-0 left-4 right-4 h-0.5 ${p.bg} rounded-full`}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 + p.delay }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
