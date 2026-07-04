"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Blocks, Zap, Calendar } from "lucide-react";
import { includedFeaturesContent } from "../data/includedFeatures";

const categories = [
  { id: "all", name: "All", icon: Blocks },
  { id: "available", name: "Available Now", icon: Zap },
  { id: "coming-soon", name: "Coming Soon", icon: Calendar },
];

const cardColors = [
  { color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20", hoverBorder: "hover:border-blue-500/40" },
  { color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20", hoverBorder: "hover:border-emerald-500/40" },
  { color: "text-violet-500", bg: "bg-violet-500/10", border: "border-violet-500/20", hoverBorder: "hover:border-violet-500/40" },
  { color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20", hoverBorder: "hover:border-amber-500/40" },
  { color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20", hoverBorder: "hover:border-rose-500/40" },
  { color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/20", hoverBorder: "hover:border-cyan-500/40" },
  { color: "text-indigo-500", bg: "bg-indigo-500/10", border: "border-indigo-500/20", hoverBorder: "hover:border-indigo-500/40" },
  { color: "text-teal-500", bg: "bg-teal-500/10", border: "border-teal-500/20", hoverBorder: "hover:border-teal-500/40" },
  { color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20", hoverBorder: "hover:border-orange-500/40" },
  { color: "text-pink-500", bg: "bg-pink-500/10", border: "border-pink-500/20", hoverBorder: "hover:border-pink-500/40" },
  { color: "text-sky-500", bg: "bg-sky-500/10", border: "border-sky-500/20", hoverBorder: "hover:border-sky-500/40" },
  { color: "text-lime-500", bg: "bg-lime-500/10", border: "border-lime-500/20", hoverBorder: "hover:border-lime-500/40" },
  { color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20", hoverBorder: "hover:border-purple-500/40" },
];

export function IncludedFeatures() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredFeatures =
    activeFilter === "all"
      ? includedFeaturesContent.features
      : includedFeaturesContent.features.filter(
          (feature) => feature.status === activeFilter
        );

  return (
    <section
      className="py-10 bg-background"
      id="features"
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
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-teal-500/10 text-teal-500 border border-teal-500/20 mb-4">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-teal-500"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Capabilities
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl md:text-5xl font-bold text-foreground leading-tight"
          >
            {includedFeaturesContent.header.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            {includedFeaturesContent.header.description}
          </motion.p>
        </div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-8"
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = activeFilter === category.id;

              return (
                <button
                  key={category.id}
                  onClick={() => setActiveFilter(category.id)}
                  className={`
                    flex items-center gap-2 px-3 md:px-4 py-2 rounded-full font-medium transition-all duration-200 text-xs md:text-sm
                    ${isActive
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                      : "bg-card text-muted-foreground border border-border hover:border-primary/30 hover:text-foreground"
                    }
                  `}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="whitespace-nowrap">{category.name}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filteredFeatures.map((feature, index) => {
                const config = cardColors[index % cardColors.length];
                const IconComponent = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.04,
                    }}
                    className={`group relative bg-card border ${config.border} ${config.hoverBorder} rounded-2xl p-5 transition-all duration-300 hover:shadow-lg overflow-hidden`}
                  >
                    {/* Status indicator */}
                    <div className="absolute top-4 right-4 relative z-10">
                      <motion.span
                        className={`inline-flex w-2 h-2 rounded-full ${feature.status === "available" ? "bg-emerald-500" : "bg-amber-500"}`}
                        animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                      />
                    </div>

                    {/* Icon + Title */}
                    <div className="flex items-start gap-3 mb-2 relative z-10">
                      <div className={`w-9 h-9 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <motion.div
                          animate={{ rotate: [0, 6, -6, 0] }}
                          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }}
                        >
                          <IconComponent className={`w-4 h-4 ${config.color}`} />
                        </motion.div>
                      </div>
                      <h3 className="text-sm font-bold text-foreground leading-snug pt-1.5">
                        {feature.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Bottom accent line */}
                    <div className={`absolute bottom-0 left-5 right-5 h-0.5 ${config.bg} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
