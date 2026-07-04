"use client";

import { motion } from "framer-motion";
import {
  Database,
  Users,
  ShoppingCart,
  GitBranch,
  Code2,
  Blocks,
  Globe,
  Eye,
  Shield,
  FileText,
  ArrowRight,
} from "lucide-react";

const apps = [
  { label: "CRM", icon: Users, color: "#3b82f6" },
  { label: "ERP", icon: Database, color: "#6366f1" },
  { label: "Customer App", icon: ShoppingCart, color: "#f59e0b" },
  { label: "Data Pipeline", icon: GitBranch, color: "#10b981" },
];

const agentTypes = [
  { label: "1st Party", sub: "Internal AI Agents", icon: Code2, color: "#3b82f6" },
  { label: "2nd Party", sub: "Bedrock / Vertex AI", icon: Blocks, color: "#6366f1" },
  { label: "3rd Party", sub: "Claude / ChatGPT", icon: Globe, color: "#f59e0b" },
];

function DataParticle({ delay, color, vertical = false }: { delay: number; color: string; vertical?: boolean }) {
  if (vertical) {
    return (
      <motion.div
        className="absolute left-1/2 w-1.5 h-1.5 rounded-full -translate-x-1/2"
        style={{ backgroundColor: color, boxShadow: `0 0 4px ${color}` }}
        animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay, ease: "linear" }}
      />
    );
  }
  return (
    <motion.div
      className="absolute top-1/2 h-1.5 w-1.5 rounded-full -translate-y-1/2"
      style={{ backgroundColor: color, boxShadow: `0 0 4px ${color}`, left: 0 }}
      animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
      transition={{ duration: 2, repeat: Infinity, delay, ease: "linear" }}
    />
  );
}

export function PlatformVisual() {
  return (
    <div className="relative w-full py-4 px-2 md:px-4 rounded-xl bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-900/40 dark:via-slate-800/20 dark:to-slate-900/40 overflow-hidden">
      <div className="flex flex-col lg:flex-row items-stretch gap-3 lg:gap-0">

        {/* Column 1: Applications */}
        <div className="lg:w-1/4 flex flex-col gap-2">
          <div className="text-center mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Applications</span>
          </div>
          {apps.map((app, i) => {
            const Icon = app.icon;
            return (
              <motion.div
                key={app.label}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                className="flex items-center gap-2 px-2.5 py-2 rounded-xl border border-slate-200 bg-white dark:border-slate-700/50 dark:bg-slate-800/30"
              >
                <div className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${app.color}20` }}>
                  <Icon className="w-3 h-3" style={{ color: app.color }} />
                </div>
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{app.label}</span>
                <motion.div
                  className="ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: app.color }}
                  animate={{ scale: [1, 1.6, 1], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Connector: Apps → Agents */}
        <div className="hidden lg:flex flex-col justify-center items-center w-12 relative">
          <div className="h-full w-[1px] bg-gradient-to-b from-blue-300/0 via-blue-400/60 to-blue-300/0 dark:via-blue-500/40 relative overflow-hidden">
            <DataParticle delay={0} color="#3b82f6" vertical />
            <DataParticle delay={0.7} color="#6366f1" vertical />
            <DataParticle delay={1.4} color="#f59e0b" vertical />
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-3">
            <ArrowRight className="w-3 h-3 text-blue-400 dark:text-blue-500" />
          </div>
        </div>

        {/* Column 2: AI Agents */}
        <div className="lg:w-[22%] flex flex-col gap-2">
          <div className="text-center mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">AI Agents</span>
          </div>
          {agentTypes.map((agent, i) => {
            const Icon = agent.icon;
            return (
              <motion.div
                key={agent.label}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-2 px-2.5 py-2 rounded-xl border relative overflow-hidden"
                style={{ borderColor: `${agent.color}30`, backgroundColor: `${agent.color}08` }}
              >
                <div className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${agent.color}20` }}>
                  <Icon className="w-3 h-3" style={{ color: agent.color }} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold leading-tight" style={{ color: agent.color }}>{agent.label}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight truncate">{agent.sub}</p>
                </div>
                <motion.div
                  className="absolute bottom-0 left-0 h-[1.5px] rounded-full"
                  style={{ background: `linear-gradient(90deg, transparent, ${agent.color}, transparent)`, width: "70%" }}
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4, ease: "linear" }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Connector: Agents → ANTS with "Logs" label */}
        <div className="hidden lg:flex flex-col justify-center items-center w-16 relative">
          <div className="flex flex-col items-center gap-1 relative">
            <div className="h-24 w-[1px] bg-gradient-to-b from-blue-300/0 via-blue-400/60 to-blue-300/0 dark:via-blue-500/40 relative overflow-hidden">
              <DataParticle delay={0.2} color="#3b82f6" vertical />
              <DataParticle delay={1.0} color="#10b981" vertical />
            </div>
            <div className="px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20">
              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Logs</span>
            </div>
            <div className="h-24 w-[1px] bg-gradient-to-b from-blue-300/0 via-blue-400/60 to-blue-300/0 dark:via-blue-500/40 relative overflow-hidden">
              <DataParticle delay={0.5} color="#3b82f6" vertical />
              <DataParticle delay={1.3} color="#10b981" vertical />
            </div>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-3">
            <ArrowRight className="w-3 h-3 text-blue-400 dark:text-blue-500" />
          </div>
        </div>

        {/* Column 3: ANTS Platform */}
        <div className="flex-1">
          <div className="text-center mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-500 dark:text-blue-400">ANTS Platform</span>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="rounded-xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:border-blue-500/30 dark:from-blue-500/10 dark:via-card/80 dark:to-indigo-500/5 p-3 relative overflow-hidden h-full"
          >
            <motion.div
              className="absolute inset-0 rounded-xl border border-blue-300/50 dark:border-blue-500/10 pointer-events-none"
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Collecting Logs badge */}
            <div className="flex justify-center mb-2 relative z-10">
              <motion.span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <motion.span
                  className="w-1 h-1 rounded-full bg-emerald-500"
                  animate={{ scale: [1, 1.6, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                Collecting Logs
              </motion.span>
            </div>

            {/* Monitor / Enforce / Prove */}
            <div className="grid grid-cols-3 gap-1.5 mb-2 relative z-10">
              {[
                { label: "Monitor", icon: Eye, color: "#3b82f6", lightBg: "bg-blue-100", darkBg: "dark:bg-blue-500/10", lightBorder: "border-blue-200", darkBorder: "dark:border-blue-500/20", lightText: "text-blue-700", darkText: "dark:text-blue-400" },
                { label: "Enforce", icon: Shield, color: "#6366f1", lightBg: "bg-blue-100", darkBg: "dark:bg-blue-500/10", lightBorder: "border-blue-200", darkBorder: "dark:border-blue-500/20", lightText: "text-blue-700", darkText: "dark:text-blue-400" },
                { label: "Prove", icon: FileText, color: "#10b981", lightBg: "bg-emerald-100", darkBg: "dark:bg-emerald-500/10", lightBorder: "border-emerald-200", darkBorder: "dark:border-emerald-500/20", lightText: "text-emerald-700", darkText: "dark:text-emerald-400" },
              ].map((p, pi) => {
                const Icon = p.icon;
                return (
                  <motion.div
                    key={p.label}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.45 + pi * 0.08 }}
                    className={`rounded-lg ${p.lightBg} ${p.darkBg} border ${p.lightBorder} ${p.darkBorder} px-1.5 py-2 text-center`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${p.lightText} ${p.darkText} mx-auto mb-0.5`} />
                    <span className={`text-[11px] font-bold ${p.lightText} ${p.darkText}`}>{p.label}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* Live ticker */}
            <div className="overflow-hidden rounded-lg bg-slate-100 dark:bg-muted/20 px-2 py-1 relative z-10">
              <motion.div
                className="flex gap-4 whitespace-nowrap"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              >
                {["Policy enforced", "Trace captured", "PII detected", "Bias flagged", "Cost tracked", "Drift detected", "Agent observed", "Risk scored",
                  "Policy enforced", "Trace captured", "PII detected", "Bias flagged", "Cost tracked", "Drift detected", "Agent observed", "Risk scored"].map((e, i) => (
                  <span key={i} className="text-[11px] text-slate-500 dark:text-muted-foreground flex items-center gap-1">
                    <motion.span
                      className={`w-1 h-1 rounded-full ${i % 3 === 0 ? "bg-blue-500" : i % 3 === 1 ? "bg-blue-500" : "bg-emerald-500"}`}
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
                    />
                    {e}
                  </span>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
