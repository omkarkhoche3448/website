"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { footerContent } from "../data/footer";
import { siteContent } from "../data/content";

// ── Wave aurora — thick filled silk ribbons with heavy blur ──
// Uses closed filled paths (not strokes) for smooth, fabric-like flowing waves.
// Matches the reference: 3-4 thick overlapping ribbons with strong center glow.
const waveBands = [
  {
    // Band 1 — main upper wave, crosses center
    top1: "M0,170 C100,160 250,175 400,185 C550,195 700,180 800,165",
    bot1: "M800,195 C700,210 550,225 400,215 C250,205 100,190 0,200",
    top2: "M0,165 C100,170 250,185 400,195 C550,205 700,175 800,160",
    bot2: "M800,200 C700,215 550,230 400,220 C250,210 100,195 0,205",
    opacity: { dark: 0.55, light: 0.25 },
    delay: 0,
  },
  {
    // Band 2 — lower wave, dips below
    top1: "M0,200 C120,210 280,195 400,205 C520,215 680,230 800,220",
    bot1: "M800,250 C680,260 520,245 400,235 C280,225 120,240 0,230",
    top2: "M0,205 C120,215 280,200 400,210 C520,220 680,235 800,225",
    bot2: "M800,255 C680,265 520,250 400,240 C280,230 120,245 0,235",
    opacity: { dark: 0.45, light: 0.2 },
    delay: 0.5,
  },
  {
    // Band 3 — crossing ribbon, flows opposite
    top1: "M0,215 C150,205 300,180 400,190 C500,200 650,215 800,200",
    bot1: "M800,225 C650,240 500,225 400,215 C300,205 150,230 0,240",
    top2: "M0,220 C150,200 300,175 400,185 C500,195 650,220 800,205",
    bot2: "M800,230 C650,245 500,230 400,220 C300,210 150,235 0,245",
    opacity: { dark: 0.4, light: 0.18 },
    delay: 1.0,
  },
  {
    // Band 4 — subtle top accent
    top1: "M0,155 C200,150 350,165 400,175 C450,185 600,175 800,160",
    bot1: "M800,180 C600,190 450,200 400,190 C350,180 200,165 0,170",
    top2: "M0,150 C200,155 350,170 400,180 C450,190 600,170 800,155",
    bot2: "M800,175 C600,195 450,205 400,195 C350,185 200,170 0,175",
    opacity: { dark: 0.3, light: 0.12 },
    delay: 1.5,
  },
];

function WaveAurora() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {/* Central glow — large, bright purple core */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full hidden dark:block"
        style={{
          width: 400,
          height: 160,
          background: "radial-gradient(ellipse at center, rgba(160,80,255,0.8) 0%, rgba(147,51,234,0.4) 35%, rgba(100,30,200,0.15) 60%, transparent 85%)",
          filter: "blur(40px)",
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full dark:hidden"
        style={{
          width: 350,
          height: 140,
          background: "radial-gradient(ellipse at center, rgba(147,51,234,0.35) 0%, rgba(147,51,234,0.12) 40%, transparent 75%)",
          filter: "blur(35px)",
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* SVG filled wave bands — dark mode */}
      <svg
        className="absolute inset-0 w-full h-full hidden dark:block"
        viewBox="0 0 800 400"
        preserveAspectRatio="none"
      >
        <defs>
          <filter id="wg-d"><feGaussianBlur in="SourceGraphic" stdDeviation="14" /></filter>
          <filter id="ws-d"><feGaussianBlur in="SourceGraphic" stdDeviation="4" /></filter>
        </defs>
        {waveBands.map((band, i) => {
          const d1 = `${band.top1} ${band.bot1} Z`;
          const d2 = `${band.top2} ${band.bot2} Z`;
          return (
            <g key={i}>
              {/* Outer glow layer — heavy blur */}
              <motion.path
                d={d1}
                fill={`rgba(147,51,234,${band.opacity.dark * 0.6})`}
                filter="url(#wg-d)"
                animate={{ d: [d1, d2, d1] }}
                transition={{ duration: 8 + i * 1.5, repeat: Infinity, ease: "easeInOut", delay: band.delay }}
              />
              {/* Core layer — lighter blur, brighter */}
              <motion.path
                d={d1}
                fill={`rgba(168,85,247,${band.opacity.dark * 0.4})`}
                filter="url(#ws-d)"
                animate={{ d: [d1, d2, d1] }}
                transition={{ duration: 8 + i * 1.5, repeat: Infinity, ease: "easeInOut", delay: band.delay }}
              />
            </g>
          );
        })}
      </svg>

      {/* SVG filled wave bands — light mode */}
      <svg
        className="absolute inset-0 w-full h-full dark:hidden"
        viewBox="0 0 800 400"
        preserveAspectRatio="none"
      >
        <defs>
          <filter id="wg-l"><feGaussianBlur in="SourceGraphic" stdDeviation="18" /></filter>
          <filter id="ws-l"><feGaussianBlur in="SourceGraphic" stdDeviation="5" /></filter>
        </defs>
        {waveBands.map((band, i) => {
          const d1 = `${band.top1} ${band.bot1} Z`;
          const d2 = `${band.top2} ${band.bot2} Z`;
          return (
            <g key={i}>
              <motion.path
                d={d1}
                fill={`rgba(147,51,234,${band.opacity.light * 0.7})`}
                filter="url(#wg-l)"
                animate={{ d: [d1, d2, d1] }}
                transition={{ duration: 8 + i * 1.5, repeat: Infinity, ease: "easeInOut", delay: band.delay }}
              />
              <motion.path
                d={d1}
                fill={`rgba(147,51,234,${band.opacity.light * 0.45})`}
                filter="url(#ws-l)"
                animate={{ d: [d1, d2, d1] }}
                transition={{ duration: 8 + i * 1.5, repeat: Infinity, ease: "easeInOut", delay: band.delay }}
              />
            </g>
          );
        })}
      </svg>

      {/* 4-side vignette — fades ribbons into background on ALL edges */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(255,255,255)_0%,transparent_20%,transparent_80%,rgb(255,255,255)_100%)] dark:bg-[linear-gradient(90deg,rgb(0,0,0)_0%,transparent_20%,transparent_80%,rgb(0,0,0)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(255,255,255)_0%,transparent_25%,transparent_75%,rgb(255,255,255)_100%)] dark:bg-[linear-gradient(180deg,rgb(0,0,0)_0%,transparent_25%,transparent_75%,rgb(0,0,0)_100%)]" />
    </div>
  );
}

// Social icons with brand colors
const socialConfig: Record<string, { icon: React.FC<{ className?: string }>; color: string; hoverBg: string }> = {
  Twitter: {
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
      </svg>
    ),
    color: "text-foreground",
    hoverBg: "hover:bg-foreground/10",
  },
  Github: {
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    color: "text-foreground",
    hoverBg: "hover:bg-foreground/10",
  },
  MessageCircle: {
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0189 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9554 2.4189-2.1568 2.4189Z" />
      </svg>
    ),
    color: "text-[#5865F2]",
    hoverBg: "hover:bg-[#5865F2]/10",
  },
  Linkedin: {
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: "text-[#0A66C2]",
    hoverBg: "hover:bg-[#0A66C2]/10",
  },
  Youtube: {
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
    color: "text-[#FF0000]",
    hoverBg: "hover:bg-[#FF0000]/10",
  },
};

// Color-coded section accents
const sectionColors = [
  { dot: "bg-blue-500", hover: "hover:text-blue-500" },
  { dot: "bg-emerald-500", hover: "hover:text-emerald-500" },
  { dot: "bg-blue-400", hover: "hover:text-blue-400" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* CTA Banner — hidden for now, will revisit */}
      {false && (
        <div className="relative overflow-hidden bg-white dark:bg-black border-t border-border/50">
          <WaveAurora />
          <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
            <div className="flex flex-col items-center text-center space-y-6">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-[1.15] tracking-tight"
              >
                See What Your AI Agents{" "}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-blue-400 dark:via-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
                  Are Actually Doing
                </span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.06 }}
                className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed"
              >
                Stop flying blind. Get complete visibility, runtime enforcement, and audit-ready evidence for every AI agent across your organization.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2"
              >
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    const target = document.querySelector("#contact");
                    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl shadow-lg shadow-blue-600/25 hover:shadow-blue-700/30 transition-all duration-200 cursor-pointer"
                >
                  Contact Sales
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
                </a>
                <a
                  href="https://app.agenticants.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-slate-100 border border-slate-200 text-slate-800 hover:bg-slate-200 hover:border-slate-300 dark:bg-white/10 dark:hover:bg-white/15 dark:text-white dark:border-white/20 dark:hover:border-white/30 font-semibold text-sm rounded-xl transition-all duration-200 cursor-pointer"
                >
                  Start a Production Pilot
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      )}

      {/* Main Footer */}
      <div className="bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-12 md:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">

              {/* Brand Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-5 space-y-5 text-center lg:text-left"
              >
                {/* Logo */}
                <div
                  className="flex items-center gap-3 cursor-pointer justify-center lg:justify-start"
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  <Image
                    src={siteContent.brand.logo}
                    alt="ANTS Platform Logo"
                    width={44}
                    height={44}
                    className="object-contain rounded-md dark:hidden"
                    loading="lazy"
                  />
                  <Image
                    src={siteContent.brand.darkLogo}
                    alt="ANTS Platform Logo"
                    width={44}
                    height={44}
                    className="object-contain rounded-md hidden dark:block"
                    loading="lazy"
                  />
                  <span className="text-lg font-bold text-foreground">
                    {footerContent.brand.name}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto lg:mx-0">
                  {footerContent.brand.description}
                </p>

                {/* Social Links with brand colors */}
                <div className="flex flex-row items-center justify-center lg:justify-start gap-2">
                  {footerContent.social.map((social, index) => {
                    const config = socialConfig[social.icon];
                    if (!config) return null;
                    const IconComponent = config.icon;

                    return (
                      <motion.a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className={`flex items-center justify-center w-9 h-9 rounded-xl ${config.color} ${config.hoverBg} border border-border transition-all duration-200`}
                        aria-label={social.name}
                        title={social.name}
                      >
                        <IconComponent className="w-4 h-4" />
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>

              {/* Navigation Sections */}
              <div className="lg:col-span-7 mt-4 lg:mt-0">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
                  {footerContent.sections.map(
                    (section, sectionIndex) => {
                      const sColor = sectionColors[sectionIndex % sectionColors.length];

                      return (
                        <motion.div
                          key={sectionIndex}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.6,
                            delay: 0.1 + sectionIndex * 0.1,
                          }}
                          className="space-y-3"
                        >
                          {/* Section title with color dot */}
                          <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                            <span className={`w-1.5 h-1.5 rounded-full ${sColor.dot}`} />
                            {section.title}
                          </h3>
                          <ul className="space-y-2">
                            {section.links.map(
                              (link, linkIndex) => (
                                <li key={linkIndex}>
                                  <a
                                    href={link.url}
                                    {...(link.external && {
                                      target: "_blank",
                                      rel: "noopener noreferrer"
                                    })}
                                    className={`text-xs md:text-sm text-muted-foreground ${sColor.hover} transition-colors duration-200 block py-0.5`}
                                  >
                                    {link.name}
                                  </a>
                                </li>
                              ),
                            )}
                          </ul>
                        </motion.div>
                      );
                    },
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-border py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4"
              >
                <p className="text-xs text-muted-foreground">
                  {footerContent.legal.copyright}
                </p>
                {/* Legal links */}
                <div className="flex items-center gap-3">
                  {footerContent.legal.links.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </motion.div>

              {/* Compliance badges */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex items-center gap-2"
              >
                {["SOC 2", "GDPR", "HIPAA", "EU AI Act"].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-muted text-muted-foreground border border-border"
                  >
                    {badge}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
