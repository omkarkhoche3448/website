"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const available = [
  { name: "JIRA", image: "/Jira.webp", url: "/docs/integrations/jira" },
  { name: "Slack", image: "/slackicon.svg", url: "/docs/integrations/slack" },
  { name: "Linear", image: "/linear.svg", url: "/docs/integrations/linear" },
  { name: "JS/TS SDK", image: "/ts.svg", url: "/docs/integrations/js-sdk" },
  { name: "Python SDK", image: "/python.svg", url: "/docs/integrations/python-sdk" },
  { name: "OpenTelemetry", image: "/opentelemetry_icon.svg", url: "/docs/integrations" },
  { name: "CrewAI", image: "/crewai_logo.jpeg", url: "/docs/integrations/crewai" },
  { name: "LangChain", image: "/langchain-color.svg", url: "/docs/integrations/langchain" },
  { name: "ServiceNow", image: "/servicenow_logo.webp", url: "/docs/integrations" },
  { name: "PagerDuty", image: "/pagerduty_logo.webp", url: "/docs/integrations" },
];

const comingSoon = [
  { name: "LlamaIndex", image: "/llamaindex_icon.webp" },
  { name: "Semantic Kernel", image: "/microsoft_icon.svg" },
  { name: "AutoGen", image: "/autogen_icon.svg" },
  { name: "Haystack", image: "/haystack_icon.webp" },
  { name: "Flowise", image: "/flowise_logo.webp" },
  { name: "Langflow", image: "/logo-langflow.svg" },
  { name: "Dify.AI", image: "/dify_icon.webp" },
  { name: "n8n", image: "/n8n_icon.svg" },
  { name: "LobeChat", image: "/lobechat_icon.webp" },
  { name: "OpenRouter", image: "/openrouter_icon.svg" },
  { name: "LiteLLM", image: "/litellm_icon.webp" },
];

function LogoItem({
  item,
  index,
  active,
}: {
  item: { name: string; image: string; url?: string };
  index: number;
  active: boolean;
}) {
  const content = (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.25, delay: index * 0.025 }}
      className={`group flex flex-col items-center gap-3 py-5 px-3 rounded-2xl transition-colors duration-150 ${
        active ? "cursor-pointer hover:bg-accent/50" : "opacity-40"
      }`}
    >
      <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          width={36}
          height={36}
          className="w-9 h-9 object-contain"
          loading="lazy"
        />
      </div>
      <span
        className={`text-xs font-medium text-center leading-tight ${
          active
            ? "text-foreground group-hover:text-foreground"
            : "text-muted-foreground/60"
        } transition-colors duration-150`}
      >
        {item.name}
      </span>
    </motion.div>
  );

  if (active && item.url) {
    return <a href={item.url}>{content}</a>;
  }
  return content;
}

export function Integrations() {
  return (
    <section
      id="integrations"
      className="scroll-mt-24 py-14 md:py-20 bg-muted/30 dark:bg-muted/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-500 border border-blue-500/20 mb-5">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-blue-500"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Ecosystem
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-3"
          >
            Integrations
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Connect with your existing AI stack
          </motion.p>
        </div>

        {/* Available */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/70">
              Available now
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-2 max-w-5xl mx-auto">
            {available.map((item, i) => (
              <LogoItem key={item.name} item={item} index={i} active />
            ))}
          </div>
        </div>

        {/* Thin divider */}
        <div className="border-t border-border/30 mx-16 mb-10" />

        {/* Coming Soon */}
        <div>
          <div className="flex items-center gap-2 mb-4 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/70">
              Coming soon
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 max-w-5xl mx-auto">
            {comingSoon.map((item, i) => (
              <LogoItem key={item.name} item={item} index={i} active={false} />
            ))}
          </div>
        </div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-center mt-8 text-xs text-muted-foreground/60"
        >
          Need something else?{" "}
          <a
            href="#contact"
            className="text-blue-500 hover:text-blue-400 font-medium transition-colors"
          >
            Request an integration
          </a>
        </motion.p>
      </div>
    </section>
  );
}
