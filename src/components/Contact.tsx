"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Rocket,
  Lightbulb,
  Shield,
  ArrowRight,
  Check,
  AlertCircle,
} from "lucide-react";
import { contactContent } from "../data/contact";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    jobTitle: "",
    agentCount: "",
    useCase: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const iconMap = {
    "\u{1F680}": Rocket,
    "\u{1F4A1}": Lightbulb,
    "\u{1F512}": Shield,
  };

  const benefitStyles = [
    { color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { color: "text-blue-500", bg: "bg-blue-500/10" },
    { color: "text-violet-500", bg: "bg-violet-500/10" },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({ name: "", email: "", company: "", jobTitle: "", agentCount: "", useCase: "" });
        }, 4000);
      } else {
        setError(result.message || "Failed to submit form. Please try again.");
        setTimeout(() => setError(null), 5000);
      }
    } catch (err) {
      console.error("Network error:", err);
      setError("Network error. Please check your connection and try again.");
      setTimeout(() => setError(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    "w-full px-3.5 py-2.5 text-sm !bg-background border border-border rounded-xl !text-foreground placeholder:!text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 transition-all duration-150";

  return (
    <section id="contact" className="scroll-mt-24 py-14 md:py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
              Get in Touch
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl md:text-5xl font-bold text-foreground leading-tight"
          >
            {contactContent.title}
          </motion.h2>
        </div>

        {/* Two-column: benefits left, form right */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-12 items-start">
          {/* Left — Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6 lg:pt-2"
          >
            <p className="text-base text-muted-foreground leading-relaxed">
              {contactContent.subtitle}
            </p>

            <div className="space-y-3">
              {contactContent.benefits.map((benefit, index) => {
                const Icon = iconMap[benefit.icon as keyof typeof iconMap];
                const s = benefitStyles[index % benefitStyles.length];

                return (
                  <div key={index} className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 ${s.bg} rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5`}
                    >
                      <Icon className={`w-4 h-4 ${s.color}`} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground leading-tight">
                        {benefit.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              {["SOC 2", "GDPR", "HIPAA", "ISO 42001"].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-muted text-muted-foreground/70 border border-border/60"
                >
                  <Shield className="w-3 h-3" />
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 relative overflow-hidden">
              {/* Success overlay */}
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 bg-card flex items-center justify-center z-10 rounded-2xl"
                >
                  <div className="text-center px-6">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                      className="w-14 h-14 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <Check className="w-7 h-7 text-emerald-500" />
                    </motion.div>
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      Demo Request Sent!
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      We&apos;ll reach out within 24 hours.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Form header */}
              <div className="mb-5">
                <h3 className="text-lg font-bold text-foreground mb-1">
                  {contactContent.form.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {contactContent.form.subtitle}
                </p>
              </div>

              {/* Error */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <p className="text-xs text-red-700 dark:text-red-300">{error}</p>
                </motion.div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name + Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-foreground/80 mb-1.5">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="John Smith"
                      className={inputBase}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground/80 mb-1.5">
                      Work Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="john@company.com"
                      className={inputBase}
                    />
                  </div>
                </div>

                {/* Company + Job Title row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-foreground/80 mb-1.5">
                      Company <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                      placeholder="Acme Corp"
                      className={inputBase}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground/80 mb-1.5">
                      Job Title
                    </label>
                    <input
                      type="text"
                      value={formData.jobTitle}
                      onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                      placeholder="e.g., AI Team Lead"
                      className={inputBase}
                    />
                  </div>
                </div>

                {/* Agent Count row */}
                <div>
                  <label className="block text-xs font-semibold text-foreground/80 mb-1.5">
                    AI Agents
                  </label>
                  <div className="relative">
                    <select
                      value={formData.agentCount}
                      onChange={(e) => handleInputChange("agentCount", e.target.value)}
                      className={`${inputBase} appearance-none cursor-pointer ${
                        !formData.agentCount ? "!text-muted-foreground/50" : ""
                      }`}
                    >
                      <option value="" disabled>
                        Select range
                      </option>
                      {contactContent.form.fields.agentCount.options?.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt} agents
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg
                        className="w-4 h-4 text-muted-foreground/40"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Use Case */}
                <div>
                  <label className="block text-xs font-semibold text-foreground/80 mb-1.5">
                    What would you like to discuss?
                  </label>
                  <textarea
                    rows={3}
                    value={formData.useCase}
                    onChange={(e) => handleInputChange("useCase", e.target.value)}
                    placeholder="e.g., We have 50+ AI agents and need governance, cost tracking, and compliance reporting..."
                    className={`${inputBase} resize-none`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-6 rounded-xl text-sm font-semibold !bg-blue-600 hover:!bg-blue-700 !text-white shadow-lg shadow-blue-600/20 transition-all duration-150 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer border-0"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      {contactContent.form.submitText}
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-muted-foreground/50 text-center">
                  {contactContent.form.privacyText}
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
