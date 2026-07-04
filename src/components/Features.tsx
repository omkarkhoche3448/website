"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { siteContent } from "../data/content";
import { ArrowRight } from "lucide-react";

export function Features() {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-5">
          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            {siteContent.features.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Button
              className="group bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25"
              asChild
            >
              <a
                href={siteContent.features.cta.primary.href}
                onClick={(e) => {
                  if (siteContent.features.cta.primary.href.startsWith("#")) {
                    e.preventDefault();
                    const target = document.querySelector(siteContent.features.cta.primary.href);
                    if (target) {
                      target.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }
                  }
                }}
              >
                {siteContent.features.cta.primary.label}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              variant="outline"
              className="border-border hover:bg-accent hover:text-accent-foreground"
              asChild
            >
              <a
                href={siteContent.features.cta.secondary.href}
                onClick={(e) => {
                  if (siteContent.features.cta.secondary.href.startsWith("#")) {
                    e.preventDefault();
                    const target = document.querySelector(siteContent.features.cta.secondary.href);
                    if (target) {
                      target.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }
                  }
                }}
              >
                {siteContent.features.cta.secondary.label}
              </a>
            </Button>
          </motion.div>

          {/* Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 max-w-4xl mx-auto"
          >
            {siteContent.features.metrics.map(
              (metric, index) => {
                const colors = [
                  { color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
                  { color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
                  { color: "text-violet-500", bg: "bg-violet-500/10", border: "border-violet-500/20" },
                ];
                const c = colors[index % colors.length];

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.25 + index * 0.1,
                    }}
                    className={`text-center p-4 rounded-2xl border ${c.border} ${c.bg}`}
                  >
                    <div className={`text-2xl md:text-3xl font-bold ${c.color}`}>
                      {metric.value}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {metric.label}
                    </div>
                  </motion.div>
                );
              },
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
