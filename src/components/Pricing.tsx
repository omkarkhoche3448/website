"use client";

import { motion } from "framer-motion";
import {
  Check,
  ArrowRight,
  Sparkles,
  Shield,
  Building2,
  Phone,
  Activity,
  Scale,
  Lock,
  CreditCard,
  Rocket,
  Users,
} from "lucide-react";
import { pricingContent } from "../data/pricing";

// NOTE: color strings must be complete literals so Tailwind's scanner detects them
const featureColumns = [
  {
    icon: Activity,
    color: "text-blue-600 dark:text-blue-400",
    checkColor: "text-blue-500 dark:text-blue-400",
    bg: "bg-blue-500/10",
    title: "Observability & Analysis",
    items: [
      "Agentic Observability (tracing, sessions, OpenTelemetry)",
      "Prompts & Playground",
      "AI Cost Optimizer & cost/latency analysis",
      "1st, 2nd & 3rd party AI agent tracing",
      "AI usage analytics & user sentiment",
    ],
  },
  {
    icon: Shield,
    color: "text-violet-600 dark:text-violet-400",
    checkColor: "text-violet-500 dark:text-violet-400",
    bg: "bg-violet-500/10",
    title: "Evaluations & Trust",
    items: [
      "Evaluations — LLM-as-a-Judge, scores, human annotation, datasets",
      "Ants Trust Models for bias & ethics detection at run-time",
      "PII / PCI / HIPAA scanning",
    ],
  },
  {
    icon: Scale,
    color: "text-emerald-600 dark:text-emerald-400",
    checkColor: "text-emerald-500 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
    title: "Governance & Compliance",
    items: [
      "AI Agent Discovery — inventory, Shadow AI detection",
      "AI Policies — guardrails & drift detection",
      "AI Compliance — ISO 42001, EU AI Act, NIST RMF, CA AI Act",
      "Risk Management Dashboard",
      "RBAC, audit logs & evidence export",
    ],
  },
  {
    icon: Lock,
    color: "text-amber-600 dark:text-amber-400",
    checkColor: "text-amber-500 dark:text-amber-400",
    bg: "bg-amber-500/10",
    title: "Integrations & Security",
    items: [
      "Slack, Jira, PagerDuty & ServiceNow integrations",
      "Enterprise SSO (Okta, EntraID)",
      "SSO & data masking",
      "Custom ingestion & retention",
      "30-day data retention",
    ],
  },
];

const highlights = [
  {
    icon: CreditCard,
    label: "Credit-Based Pricing",
    desc: "Pay for what you use — credits flex across all modules",
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Rocket,
    label: "Rapid Onboarding",
    desc: "One-click integrations via OpenTelemetry, Python & JS SDKs",
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Users,
    label: "Dedicated CSM",
    desc: "Customer success manager + Enterprise SLA included",
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-500/10",
  },
];

export function Pricing() {
  const handleContactSales = () => {
    const target = document.querySelector("#contact");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.location.href = "#contact";
  };

  const handleGetStarted = () => {
    window.open("https://app.agenticants.ai", "_blank");
  };

  const plan = pricingContent.plans[0];

  return (
    <section
      id="pricing"
      className="scroll-mt-72 py-14 md:py-20 bg-muted/30 dark:bg-muted/10 relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(99,102,241,0.07),transparent)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ── Section Header ── */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 mb-5">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-blue-500"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Pricing
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl md:text-5xl font-bold text-foreground leading-[1.12] tracking-tight mb-4"
          >
            One Platform. Full Coverage.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base md:text-lg text-muted-foreground leading-relaxed"
          >
            {pricingContent.subtitle}
          </motion.p>
        </div>

        {/* ── Main Enterprise Card ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative rounded-2xl overflow-hidden border border-blue-200 dark:border-blue-500/30 shadow-xl shadow-blue-500/5 dark:shadow-blue-500/10 bg-white dark:bg-transparent"
        >
          {/* Dark mode only: premium dark background */}
          <div className="hidden dark:block absolute inset-0 bg-gradient-to-br from-[#0e1320] via-[#0b1018] to-[#080c15]" />
          {/* Top ambient glow (subtle in both modes) */}
          <div className="absolute top-0 left-0 right-0 h-48 bg-[radial-gradient(ellipse_80%_100%_at_50%_0%,rgba(99,102,241,0.05),transparent)] dark:bg-[radial-gradient(ellipse_80%_100%_at_50%_0%,rgba(99,102,241,0.12),transparent)] pointer-events-none" />

          <div className="relative">
            {/* ── Top: Plan info + CTAs ── */}
            <div className="px-7 sm:px-10 pt-9 pb-8 grid grid-cols-1 md:grid-cols-[1fr_260px] gap-8">

              {/* LEFT: Badge + Name + Pricing */}
              <div>
                {/* Plan identity */}
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
                    <Sparkles className="w-3 h-3" />
                    {plan.badge}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1.5 leading-tight">
                  {plan.name}
                </h3>
                <p
                  className="text-sm text-slate-500 dark:text-white/75 leading-relaxed max-w-sm"
                  style={{ textDecoration: "none" }}
                >
                  {plan.description}
                </p>
              </div>

              {/* RIGHT: CTAs — vertically centered */}
              <div className="flex flex-col justify-center gap-3">
                {/* Primary: Contact Sales */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleContactSales}
                  className="group w-full h-12 px-5 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/25 hover:shadow-blue-500/35 cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Contact Sales</span>
                  <ArrowRight className="w-4 h-4 flex-shrink-0 group-hover:translate-x-0.5 transition-transform duration-200" />
                </motion.button>

                {/* Secondary: Start Pilot */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleGetStarted}
                  className="w-full h-12 px-5 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2
                    bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 hover:border-slate-300
                    dark:bg-white/[0.06] dark:hover:bg-white/[0.10] dark:text-slate-200 dark:border-white/[0.10] dark:hover:border-white/[0.20]
                    cursor-pointer"
                >
                  {plan.cta}
                </motion.button>

                <p className="text-[11px] text-slate-400 dark:text-slate-500 text-center leading-snug">
                  No credit card required to get started
                </p>
              </div>
            </div>

            {/* ── Bottom: Feature Grid ── */}
            <div className="px-7 sm:px-10 py-7 sm:py-9 border-t border-slate-100/60 dark:border-white/[0.05]">
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-6">
                Everything Included
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-7">
                {featureColumns.map((col, colIdx) => {
                  const Icon = col.icon;
                  return (
                    <motion.div
                      key={colIdx}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 + colIdx * 0.07 }}
                      className="flex flex-col gap-3"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-7 h-7 rounded-lg ${col.bg} flex items-center justify-center flex-shrink-0`}
                        >
                          <Icon className={`w-3.5 h-3.5 ${col.color}`} />
                        </div>
                        <h4
                          className={`text-xs font-bold leading-tight ${col.color}`}
                        >
                          {col.title}
                        </h4>
                      </div>

                      <ul className="space-y-2">
                        {col.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check
                              className={`w-3 h-3 flex-shrink-0 mt-[3px] ${col.checkColor}`}
                            />
                            <span className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
              </div>

              {/* ISO Auditor note */}
              {"note" in plan && (plan as { note?: string }).note && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="mt-7 py-3 px-4 rounded-xl bg-amber-50 dark:bg-amber-500/[0.07] border border-amber-200 dark:border-amber-500/20"
                >
                  <p className="text-xs text-amber-700 dark:text-amber-400 flex items-center gap-2 font-medium">
                    <Shield className="w-3.5 h-3.5 flex-shrink-0" />
                    {(plan as { note: string }).note}
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

        {/* ── Highlights row ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.45 + i * 0.07 }}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-card border border-border/60"
              >
                <div
                  className={`w-8 h-8 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0`}
                >
                  <Icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground leading-tight">
                    {item.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
