"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Shield,
  FileText,
  DollarSign,
  AlertTriangle,
  Lock,
  BarChart3,
  CheckCircle2,
  Bell,
  Users,
  Package,
  Cpu,
  Server,
  Eye,
  TrendingUp,
} from "lucide-react";

const cubicBezier: [number, number, number, number] = [0.22, 1, 0.36, 1];

function PulsingDot({ color, delay = 0 }: { color: string; delay?: number }) {
  return (
    <motion.div
      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
      style={{ backgroundColor: color, boxShadow: `0 0 4px ${color}` }}
      animate={{ scale: [1, 1.6, 1], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity, delay }}
    />
  );
}

// Animated data particle flowing left → right inside a track
function DataParticle({ delay, color }: { delay: number; color: string }) {
  return (
    <motion.div
      className="absolute top-1/2 h-1.5 w-1.5 rounded-full -translate-y-1/2"
      style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}`, left: 0 }}
      animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, delay, ease: "linear" }}
    />
  );
}

export function ArchitectureSection() {
  return (
    <section className="py-16 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/5 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 mb-4">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-indigo-500"
                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Architecture
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl md:text-5xl font-bold text-foreground leading-tight"
          >
            ANTS Platform Solution Architecture
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Deploy in 1–2 hours via SDKs, eBPF agent, or OpenTelemetry integrations.
          </motion.p>
        </div>

        {/* Main Architecture: horizontal 3-column layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: cubicBezier }}
          className="rounded-2xl border-2 border-blue-200 dark:border-blue-500/30 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/50 dark:from-blue-500/5 dark:via-card/60 dark:to-blue-500/5 p-4 md:p-6 relative overflow-hidden"
        >
          {/* Animated glow */}
          <motion.div
            className="absolute inset-0 rounded-2xl border border-blue-500/10 pointer-events-none"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* Horizontal data flow track (desktop) */}
          <div className="hidden md:block absolute top-[38%] left-[15%] right-[15%] h-[1px] bg-blue-500/10 pointer-events-none overflow-hidden">
            <DataParticle delay={0}   color="#3b82f6" />
            <DataParticle delay={1.2} color="#f59e0b" />
            <DataParticle delay={2.4} color="#10b981" />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row gap-3 md:gap-4">

            {/* LEFT: AI Logs */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: cubicBezier }}
              className="w-full md:w-36 lg:w-44 flex-shrink-0"
            >
              <div className="rounded-xl border border-slate-200 dark:border-slate-500/30 bg-slate-50 dark:bg-transparent p-3 h-full">
                <div className="flex items-center gap-1.5 mb-3">
                  <div className="w-6 h-6 rounded-md bg-slate-500/20 flex items-center justify-center flex-shrink-0">
                    <Activity className="w-3 h-3 text-slate-500 dark:text-slate-400" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">AI Logs</span>
                  <PulsingDot color="#94a3b8" delay={0} />
                </div>
                <div className="space-y-1.5">
                  {["Input", "Output", "Metadata", "Scores"].map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.15 + i * 0.06 }}
                      className="rounded-lg border border-slate-200 dark:border-slate-500/20 bg-slate-100 dark:bg-slate-500/10 px-2.5 py-1.5 text-center"
                    >
                      <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* CENTER: Observe & Govern + Audit stacked */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.2, ease: cubicBezier }}
              className="flex-1 flex flex-col gap-3"
            >
              {/* Observe & Govern */}
              <div className="rounded-xl border-2 border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/5 p-3 relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 rounded-xl border border-blue-500/10 pointer-events-none"
                  animate={{ opacity: [0.2, 0.6, 0.2] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <div className="flex items-center gap-1.5 mb-2 relative z-10">
                  <div className="w-6 h-6 rounded-md bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <Eye className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Observe &amp; Govern</span>
                  <PulsingDot color="#3b82f6" delay={0.3} />
                </div>
                <div className="grid grid-cols-3 gap-1.5 relative z-10">
                  {[
                    { label: "Tracing",       color: "text-blue-600 dark:text-blue-400",    bg: "bg-blue-100 dark:bg-blue-500/10",    border: "border-blue-200 dark:border-blue-500/20" },
                    { label: "Access",        color: "text-blue-600 dark:text-blue-400",    bg: "bg-blue-100 dark:bg-blue-500/10",    border: "border-blue-200 dark:border-blue-500/20" },
                    { label: "Usage/Cost",    color: "text-blue-600 dark:text-blue-400",    bg: "bg-blue-100 dark:bg-blue-500/10",    border: "border-blue-200 dark:border-blue-500/20" },
                    { label: "Data Leakage",  color: "text-amber-600 dark:text-amber-400",  bg: "bg-amber-100 dark:bg-amber-500/10",  border: "border-amber-200 dark:border-amber-500/20" },
                    { label: "AI Policies",   color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-100 dark:bg-blue-500/10", border: "border-blue-200 dark:border-blue-500/20" },
                    { label: "Guardrails",    color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-100 dark:bg-emerald-500/10", border: "border-emerald-200 dark:border-emerald-500/20" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: 0.25 + i * 0.05 }}
                      className={`rounded-lg ${item.bg} border ${item.border} px-1.5 py-1.5 text-center`}
                    >
                      <span className={`text-[11px] font-semibold ${item.color} leading-tight`}>{item.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Audit */}
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-500/25 bg-emerald-50 dark:bg-emerald-500/5 p-3">
                <div className="flex items-center gap-1.5 mb-2">
                  <div className="w-6 h-6 rounded-md bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Audit</span>
                  <PulsingDot color="#10b981" delay={0.5} />
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { label: "Evidence Collection", color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-100 dark:bg-emerald-500/10", border: "border-emerald-200 dark:border-emerald-500/20" },
                    { label: "Drift Detection",     color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-100 dark:bg-emerald-500/10", border: "border-emerald-200 dark:border-emerald-500/20" },
                    { label: "BoM Generations",     color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-100 dark:bg-emerald-500/10", border: "border-emerald-200 dark:border-emerald-500/20" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: 0.35 + i * 0.06 }}
                      className={`rounded-lg ${item.bg} border ${item.border} px-1.5 py-1.5 text-center`}
                    >
                      <span className={`text-[11px] font-semibold ${item.color} leading-tight`}>{item.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* RIGHT: Output capabilities */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, ease: cubicBezier }}
              className="w-full md:w-36 lg:w-44 flex-shrink-0"
            >
              <div className="rounded-xl border border-blue-200 dark:border-blue-500/20 bg-transparent dark:bg-transparent p-3 h-full">
                <div className="space-y-1.5">
                  {[
                    { label: "Monitoring",      icon: Activity },
                    { label: "Analytics",       icon: TrendingUp },
                    { label: "Guardrails",      icon: Shield },
                    { label: "Evaluations",     icon: CheckCircle2 },
                    { label: "Cost Optimizer",  icon: DollarSign },
                    { label: "Analytics",       icon: BarChart3 },
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.25, delay: 0.3 + i * 0.05 }}
                        className="rounded-lg border border-blue-200 dark:border-blue-500/20 bg-blue-100 dark:bg-blue-500/15 px-2.5 py-1.5 flex items-center gap-1.5"
                      >
                        <Icon className="w-3 h-3 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                        <span className="text-[11px] font-semibold text-blue-700 dark:text-blue-300">{item.label}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

          </div>

          {/* Platform row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.4, ease: cubicBezier }}
            className="relative z-10 mt-3"
          >
            <div className="rounded-xl border border-indigo-200 dark:border-indigo-500/25 bg-transparent p-3">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Platform</span>
                <PulsingDot color="#6366f1" delay={0.6} />
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {[
                  { label: "Alerts",            icon: Bell,      color: "text-rose-600 dark:text-rose-400",     bg: "bg-rose-100 dark:bg-rose-500/15",     border: "border-rose-200 dark:border-rose-500/25" },
                  { label: "Trusted Models",    icon: Shield,    color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-100 dark:bg-blue-500/15", border: "border-blue-200 dark:border-blue-500/25" },
                  { label: "RBAC / Audit Logs", icon: Users,     color: "text-blue-600 dark:text-blue-400",     bg: "bg-blue-100 dark:bg-blue-500/15",     border: "border-blue-200 dark:border-blue-500/25" },
                  { label: "Integrations",      icon: Package,   color: "text-amber-600 dark:text-amber-400",   bg: "bg-amber-100 dark:bg-amber-500/15",   border: "border-amber-200 dark:border-amber-500/25" },
                  { label: "SDKs",              icon: Cpu,       color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-100 dark:bg-emerald-500/15", border: "border-emerald-200 dark:border-emerald-500/25" },
                  { label: "LLM Inventory",     icon: BarChart3, color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-100 dark:bg-indigo-500/15", border: "border-indigo-200 dark:border-indigo-500/25" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: 0.45 + i * 0.05 }}
                      className={`rounded-lg border ${item.border} ${item.bg} px-2 py-2 flex flex-col items-center gap-1 text-center`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${item.color}`} />
                      <span className={`text-[11px] font-semibold ${item.color} leading-tight`}>{item.label}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

        </motion.div>

        {/* Secure Cloud and VPC banner */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.5, ease: cubicBezier }}
          className="mt-3"
        >
          <div className="rounded-xl border border-amber-300 dark:border-amber-500/30 bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100 dark:from-amber-500/10 dark:via-amber-500/15 dark:to-amber-500/10 px-5 py-3 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8">
            {[
              { label: "Secure Cloud",      sub: "Hosted & fully managed",          icon: Server },
              { label: "VPC Deployments",   sub: "Deploy in your own environment",  icon: Lock },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  className="flex items-center gap-2.5"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.55 + i * 0.1 }}
                >
                  <div className="w-8 h-8 rounded-lg bg-amber-100 border border-amber-300 dark:bg-amber-500/20 dark:border-amber-500/30 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-amber-600 dark:text-amber-400">{item.label}</p>
                    <p className="text-[11px] text-muted-foreground">{item.sub}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
