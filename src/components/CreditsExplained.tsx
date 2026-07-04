
import { motion } from "framer-motion";
import {
  Calculator,
  Zap,
  Users,
  BarChart3,
  Shield,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { creditsContent } from "../data/credits";

const creditCardColors = [
  { color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  { color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  { color: "text-violet-500", bg: "bg-violet-500/10", border: "border-violet-500/20" },
  { color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
  { color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20" },
  { color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
  { color: "text-indigo-500", bg: "bg-indigo-500/10", border: "border-indigo-500/20" },
  { color: "text-teal-500", bg: "bg-teal-500/10", border: "border-teal-500/20" },
];

export function CreditsExplained() {
  const iconMap = {
    "1 Trace": BarChart3,
    "1 Observability Event": Zap,
    "1 Score/Evaluation": CheckCircle,
    "1 Cost Optimizer Run/model": Calculator,
    "1 Cost Recommendation": Calculator,
    "1 Active Policy": Shield,
    "1 Agent (Discovered/Managed)": Users,
    "1 User": Users,
  };

  return (
    <section className="py-10 bg-muted/30 dark:bg-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-500 border border-amber-500/20 mb-4">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-amber-500"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Simple Pricing
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl md:text-5xl font-bold text-foreground leading-tight"
          >
            How Credits Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Every action costs exactly{" "}
            <span className="font-semibold text-foreground">1 credit</span>.
            No hidden fees, no complex calculations — just simple, predictable pricing.
          </motion.p>
        </div>

        {/* Credit Rates Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-10"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {creditsContent.creditRates.map((rate, index) => {
              const Icon =
                iconMap[rate.action as keyof typeof iconMap] || Calculator;
              const c = creditCardColors[index % creditCardColors.length];

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                  className={`group bg-card border ${c.border} hover:border-opacity-60 rounded-2xl p-4 text-center hover:shadow-lg transition-all duration-300 relative overflow-hidden`}
                >
                  <div className={`w-9 h-9 ${c.bg} rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                    <motion.div
                      animate={{ rotate: [0, 8, -8, 0] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }}
                    >
                      <Icon className={`w-4 h-4 ${c.color}`} />
                    </motion.div>
                  </div>
                  <p className="font-medium text-foreground text-xs md:text-sm leading-tight mb-1">
                    {rate.action.replace("1 ", "")}
                  </p>
                  <div className="flex items-center justify-center gap-1">
                    <span className={`text-lg font-bold ${c.color}`}>1</span>
                    <span className="text-xs text-muted-foreground">credit</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Scale Plan Example */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-card border border-border rounded-2xl p-6 md:p-8 max-w-4xl mx-auto"
        >
          <div className="text-center mb-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-violet-500/10 text-violet-500 border border-violet-500/20 mb-3">
              Example
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-foreground">
              Scale with 10,000 credits
            </h3>
          </div>

          {/* Breakdown List */}
          <div className="space-y-2 mb-4">
            {creditsContent.example.breakdown.map(
              (item, index) => {
                const c = creditCardColors[index % creditCardColors.length];

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: 0.35 + index * 0.04,
                    }}
                    className={`flex items-center justify-between p-3 rounded-xl border ${c.border} ${c.bg}`}
                  >
                    <span className="text-sm font-medium text-foreground">
                      {item.usage}
                    </span>
                    <div className="flex items-center gap-2">
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className={`text-sm font-semibold ${c.color}`}>
                        {item.credits}
                      </span>
                    </div>
                  </motion.div>
                );
              },
            )}
          </div>

          {/* Total */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="border-t border-border pt-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-base md:text-lg font-bold text-foreground">
                Total
              </span>
              <span className="text-lg md:text-xl font-bold text-primary">
                = 10,000 credits
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
