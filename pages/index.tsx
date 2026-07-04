import Head from "next/head";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { PlatformIntro } from "@/components/PlatformIntro";
import { Challenges } from "@/components/Challenges";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { DevSecOpsSection } from "@/components/DevSecOpsSection";
import { Integrations } from "@/components/Integrations";
import { Pricing } from "@/components/Pricing";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ScrollSpyManager } from "@/components/ScrollSpyManager";

export default function Home() {
  return (
    <>
      <Head>
        {/* Primary Meta Tags */}
        <title>ANTS Platform | AI Productivity, Security & Observability for AI Agents</title>
        <meta
          name="title"
          content="ANTS Platform | AI Productivity, Security & Observability for AI Agents"
        />
        <meta
          name="description"
          content="ANTS helps enterprises improve AI productivity with AI observability, Shadow AI detection, AI governance, guardrails, compliance monitoring, and real-time security for AI agents and LLM workflows."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="ANTS Platform Inc." />
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />

        {/* LinkedIn */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://agenticants.ai/" />
        <meta
          property="og:title"
          content="ANTS Platform | AI Productivity, Security & Observability for AI Agents"
        />
        <meta
          property="og:description"
          content="ANTS helps enterprises improve AI productivity with AI observability, Shadow AI detection, AI governance, guardrails, compliance monitoring, and real-time security for AI agents and LLM workflows."
        />
        <meta
          property="og:image"
          content="https://agenticants.ai/Ants-Dark.png"
        />
        <meta property="og:image:width" content="1024" />
        <meta property="og:image:height" content="1024" />
        <meta
          property="og:image:alt"
          content="ANTS Platform | AI Productivity, Security & Observability for AI Agents"
        />
        <meta property="og:site_name" content="ANTS Platform" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://agenticants.ai/" />
        <meta
          name="twitter:title"
          content="ANTS Platform | AI Productivity, Security & Observability for AI Agents"
        />
        <meta
          name="twitter:description"
          content="ANTS helps enterprises improve AI productivity with AI observability, Shadow AI detection, AI governance, guardrails, compliance monitoring, and real-time security for AI agents and LLM workflows."
        />
        <meta
          name="twitter:image"
          content="https://agenticants.ai/Ants-Dark.png"
        />
        <meta name="twitter:site" content="@ANTSPlatform" />
        <meta name="twitter:creator" content="@ANTSPlatform" />

        {/* Additional SEO */}
        <link rel="canonical" href="https://agenticants.ai/" />

        {/* Favicons and Icons */}
        <link rel="icon" type="image/png" href="/ants-cropped.png" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link rel="manifest" href="/manifest.json" />

        {/* Theme Colors for PWA */}
        <meta
          name="theme-color"
          content="#000000"
          media="(prefers-color-scheme: dark)"
        />
        <meta
          name="theme-color"
          content="#ffffff"
          media="(prefers-color-scheme: light)"
        />

        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "ANTS Platform",
              legalName: "ANTS Platform Inc.",
              url: "https://agenticants.ai",
              logo: "https://agenticants.ai/ants-cropped.png",
              description:
                "ANTS Platform — AI Native Tracking & Safeguards. Runtime control for AI agents with security, governance, observability, and compliance built in.",
              foundingDate: "2026",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Pleasanton",
                addressRegion: "CA",
                addressCountry: "US",
              },
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "Sales",
                  email: "sales@agenticants.ai",
                  url: "https://agenticants.ai/#contact",
                },
                {
                  "@type": "ContactPoint",
                  contactType: "Customer Support",
                  email: "administrator@agenticants.ai",
                },
              ],
              sameAs: [
                "https://x.com/AgenticAntsAi",
                "https://github.com/ants-platform",
                "https://www.linkedin.com/company/agentic-ants/",
                "https://www.youtube.com/@AgenticAnts101",
                "https://discord.com/channels/1409972156770685172/1417965502030155818",
              ],
            }),
          }}
        />

        {/* Structured Data - WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "ANTS Platform",
              url: "https://agenticants.ai",
              description:
                "ANTS Platform — AI Native Tracking & Safeguards. Runtime control for AI agents with security, governance, observability, and compliance built in.",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://agenticants.ai/?s={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />

        {/* Structured Data - SoftwareApplication */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "ANTS Platform",
              applicationCategory: "BusinessApplication",
              applicationSubCategory: "AI Governance Platform",
              operatingSystem: "Web",
              offers: [
                {
                  "@type": "Offer",
                  name: "Free Tier",
                  price: "0",
                  priceCurrency: "USD",
                  description: "50,000 credits (30day free trial)",
                },
                {
                  "@type": "Offer",
                  name: "Scale Plan",
                  price: "49",
                  priceCurrency: "USD",
                  billingIncrement: "month",
                  description:
                    "$49/month – 1,000,000 credits - Ideal for startups & dev teams",
                },
                {
                  "@type": "Offer",
                  name: "Enterprise",
                  description:
                    "Custom pricing - Governance, RBAC, compliance, SLA, AD and Okta Integration",
                },
              ],
              description:
                "ANTS Platform — AI Native Tracking & Safeguards. Runtime control for AI agents with security, governance, observability, and compliance built in.",
              featureList: [
                "Real-time AI Governance & Policy Enforcement",
                "AI Cost Optimization (FinOps for AI & Agents)",
                "AI Resilience (SRE for LLMs & Agents)",
                "Audit-ready AI Risk Management",
                "AI Security Posture & Compliance Detection",
                "Free LLMOps + LLMSecOps (Developer-first)",
                "GDPR-Ready Data Protection",
                "HIPAA-Ready Healthcare Compliance",
                "SOC 2 Security Framework",
                "EU AI Act Regulatory Alignment",
              ],
            }),
          }}
        />

        {/* Structured Data - FAQ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "What is AI Governance?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "AI Governance is the practice of managing and controlling AI systems to ensure they operate safely, ethically, and in compliance with regulations. ANTS Platform provides real-time AI governance with policy enforcement, security posture monitoring, PII/PHI detection, audit trails, and compliance for GDPR, HIPAA, and EU AI Act requirements.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How does ANTS Platform reduce AI cost?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "ANTS Platform reduces AI and LLM costs by 30-60% through per-agent cost tracking, token-level monitoring, budget controls, and automated model right-sizing. Our platform provides real-time cost visibility, identifies wasteful spending, optimizes model selection, and forecasts AI spend and ROI.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is ANTS Platform free to start?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes, ANTS Platform offers 50,000 free credits for 30 days with no credit card required. This includes full access to AI governance, cost tracking, security posture monitoring, and observability features. Upgrade to the Scale plan at $49/month for 1,000,000 credits when you need more capacity.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Does it support EU AI Act?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes, ANTS Platform is EU AI Act aligned. The platform provides governance controls, risk management, compliance detection, and audit trails required for EU AI Act compliance. We help organizations classify AI systems, implement guardrails, and maintain documentation for regulatory requirements.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How is this different from LLMOps?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "ANTS Platform goes beyond traditional LLMOps by combining AI Security, Governance, and Observability in one platform. While LLMOps focuses on model operations, ANTS adds enterprise governance with policy enforcement, compliance detection (GDPR, HIPAA, EU AI Act), cost optimization, and security posture management specifically for AI agents and GenAI systems.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can I track cost per agent?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes, ANTS Platform provides granular per-agent cost tracking with token-level analytics. You can monitor individual agent spending, set budget controls, track cost trends, analyze ROI per agent, and identify which agents consume the most resources. This enables precise cost allocation and optimization across your AI agent fleet.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Does it detect PII & PHI?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes, ANTS Platform detects PII (Personally Identifiable Information), PHI (Protected Health Information), and PCI data in both AI inputs and outputs before or after production. The platform provides real-time detection, automated alerts, policy enforcement to block sensitive data exposure, and maintains audit trails for GDPR and HIPAA compliance.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What LLMs are supported?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "ANTS Platform supports all major LLM providers and frameworks including OpenAI, Claude (Anthropic), Gemini (Google), LangChain, LlamaIndex, and custom AI agents. The platform integrates with Python SDK, Javascript SDK, Java SDK, and provides seamless observability across multi-model and multi-agent systems regardless of the underlying LLM provider.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is this enterprise-ready?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes, ANTS Platform is enterprise-ready with RBAC (Role-Based Access Control), GDPR compliance, HIPAA readiness, SOC 2 security framework, EU AI Act alignment, SLA guarantees, and Active Directory/Okta integration. The Enterprise plan includes custom pricing, advanced governance features, compliance reporting, and dedicated support for organizations with 1,000-10,000+ employees.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can I self-host?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Self-hosting options are available for Enterprise customers requiring on-premise deployment for data sovereignty, regulatory compliance, or security requirements. Contact our sales team at sales@agenticants.ai to discuss self-hosted deployment, private cloud options, and custom enterprise configurations tailored to your infrastructure needs.",
                  },
                },
              ],
            }),
          }}
        />
      </Head>

      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {/* Theme-aware radial gradient background */}
        <div className="fixed inset-0 z-[-2] bg-background">
          <div className="absolute inset-0 bg-gradient-hero-light dark:bg-gradient-hero-dark" />
        </div>

        {/* Dotted overlay pattern - top 30% of viewport with fade effect */}
        <div className="fixed top-0 left-0 w-full h-[100vh] z-[1] pointer-events-none">
          <div
            className="absolute inset-0
                        bg-[radial-gradient(circle_at_1px_1px,#d1d5db_1px,transparent_1px)]
                        dark:bg-[radial-gradient(circle_at_1px_1px,#4b5563_1px,transparent_1px)]
                        [background-size:16px_16px]
                        opacity-60 dark:opacity-40"
          ></div>
          {/* Fade out gradient for smooth blending */}
          <div
            className="absolute inset-0
                        bg-gradient-to-b from-transparent via-transparent to-[#ffffff]
                        dark:bg-gradient-to-b dark:from-transparent dark:via-transparent dark:to-[#000000]"
          ></div>
        </div>

        <ScrollSpyManager />
        <Navbar />
        <main>
          <Hero />
          <Challenges />
          <PlatformIntro />
          <ArchitectureSection />
          <DevSecOpsSection />
          <Integrations />
          <Pricing />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
