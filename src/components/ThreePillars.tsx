
import { motion } from "framer-motion";
import { ArrowRight, Eye, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { threePillarsContent } from "../data/threePillars";

// Live activity ticker for the framework card
function LiveTicker() {
  const events = [
    "Agent traced",
    "Policy enforced",
    "Risk scored",
    "Cost tracked",
    "Compliance verified",
    "Drift detected",
    "Incident routed",
    "Evidence collected",
    "Agent traced",
    "Policy enforced",
    "Risk scored",
    "Cost tracked",
    "Compliance verified",
    "Drift detected",
    "Incident routed",
    "Evidence collected",
  ];

  return (
    <div className="overflow-hidden rounded-lg bg-muted/50 dark:bg-muted/20 px-2.5 py-1.5 mb-6">
      <motion.div
        className="flex gap-4 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        {events.map((event, i) => (
          <span key={i} className="text-[11px] text-muted-foreground flex items-center gap-1">
            <motion.span
              className={`w-1 h-1 rounded-full ${i % 3 === 0 ? "bg-blue-500" : i % 3 === 1 ? "bg-blue-500" : "bg-emerald-500"}`}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            />
            {event}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function ThreePillars() {
  const pillar = threePillarsContent.pillars[0];

  const sectionMeta: Record<string, { icon: typeof Eye; color: string; bg: string; border: string; hoverBorder: string; dotColor: string }> = {
    Visibility: {
      icon: Eye,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
      hoverBorder: "hover:border-blue-500/40",
      dotColor: "#3b82f6",
    },
    Govern: {
      icon: ShieldCheck,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
      hoverBorder: "hover:border-blue-500/40",
      dotColor: "#3b82f6",
    },
  };

  return (
    <section
      id="pillars"
      className="py-16 bg-background relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 space-y-4">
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
              Platform
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl md:text-5xl font-bold text-foreground leading-tight"
          >
            {threePillarsContent.header.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            {threePillarsContent.header.description}
          </motion.p>
        </div>

        {/* Platform Card */}
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card border border-border rounded-2xl p-6 md:p-8 relative overflow-hidden"
          >
            {/* Pulsing border glow */}
            <motion.div
              className="absolute inset-0 rounded-2xl border-2 border-indigo-500/10"
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Subtle grid background */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.02] dark:opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="pillars-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#pillars-grid)" />
            </svg>

            {/* Pillar Header */}
            <div className="text-center mb-8 relative z-10">
              <div className="flex items-center justify-center gap-3 mb-3">
                <motion.div
                  className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <pillar.icon className={`w-5 h-5 ${pillar.accent}`} />
                </motion.div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${pillar.bgAccent}`}>
                  <motion.span
                    className="w-1.5 h-1.5 rounded-full bg-blue-500"
                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  />
                  <span className={pillar.accent}>{pillar.focus}</span>
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                {pillar.title}
              </h3>
              <h4 className={`text-sm md:text-base font-semibold ${pillar.accent} mb-3`}>
                {pillar.subtitle}
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                {pillar.description}
              </p>
            </div>

            {/* Live Activity Ticker */}
            <div className="relative z-10">
              <LiveTicker />
            </div>

            {/* Visibility & Govern Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6 relative z-10">
              {pillar.sections?.map((section, sectionIndex) => {
                const meta = sectionMeta[section.name];
                const SectionIcon = meta.icon;

                return (
                  <motion.div
                    key={sectionIndex}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: sectionIndex * 0.15,
                    }}
                    className={`group rounded-2xl border ${meta.border} ${meta.hoverBorder} ${meta.bg} p-5 transition-all duration-300 hover:shadow-lg relative overflow-hidden`}
                  >
                    {/* Section Header */}
                    <div className="flex items-center gap-3 mb-4 relative z-10">
                      <div className={`w-9 h-9 rounded-xl ${meta.bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <motion.div
                          animate={{ rotate: [0, 8, -8, 0] }}
                          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: sectionIndex * 1 }}
                        >
                          <SectionIcon className={`w-4 h-4 ${meta.color}`} />
                        </motion.div>
                      </div>
                      <div className="flex items-center gap-2">
                        <h4 className={`text-lg font-bold ${meta.color}`}>
                          {section.name}
                        </h4>
                        <motion.span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: meta.dotColor }}
                          animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 2, repeat: Infinity, delay: sectionIndex * 0.5 }}
                        />
                      </div>
                    </div>

                    {/* Categories */}
                    <div className="space-y-4 relative z-10">
                      {section.categories.map((category, catIndex) => (
                        <div key={catIndex}>
                          <div className="flex items-center gap-2 mb-2">
                            <motion.div
                              className="w-7 h-7 rounded-lg bg-card flex items-center justify-center border border-border/50"
                              animate={{ scale: [1, 1.05, 1] }}
                              transition={{ duration: 3, repeat: Infinity, delay: catIndex * 0.8 }}
                            >
                              <category.icon className={`w-3.5 h-3.5 ${meta.color}`} />
                            </motion.div>
                            <h5 className="text-sm font-semibold text-foreground">
                              {category.category}
                            </h5>
                          </div>

                          <div className="space-y-1 pl-9">
                            {category.items.map((item, itemIndex) => (
                              <motion.div
                                key={itemIndex}
                                className="flex items-start gap-2"
                                initial={{ opacity: 0, x: -5 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: 0.2 + sectionIndex * 0.15 + catIndex * 0.1 + itemIndex * 0.05 }}
                              >
                                <motion.div
                                  className={`w-1.5 h-1.5 rounded-full ${meta.color.replace('text-', 'bg-')} flex-shrink-0 mt-1.5`}
                                  animate={{ opacity: [0.4, 1, 0.4] }}
                                  transition={{ duration: 2.5, repeat: Infinity, delay: itemIndex * 0.3 }}
                                />
                                <span className="text-sm text-muted-foreground leading-relaxed">
                                  {item}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="text-center relative z-10">
              <Link href={pillar.ctaHref} target="_blank" rel="noopener noreferrer">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-semibold transition-colors duration-200 shadow-lg shadow-blue-600/25"
                >
                  {pillar.cta}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
