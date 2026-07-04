import {
  Shield,
  DollarSign,
  Activity,
  FileCheck,
  Lock,
} from "lucide-react";

export const threePillarsContent = {
  header: {
    title: "AI Governance Platform",
    description:
      "End-to-end discovery and real-time inventory management of first-, second-, and third-party AI agents across the enterprise, including Shadow AI systems.",
  },
  pillars: [
    {
      id: "aigp",
      icon: Shield,
      title: "ANTS Platform",
      subtitle: "Unified Governance, Compliance & Observability",
      focus: "Enterprise Focus",
      description:
        "A unified platform delivering end-to-end AI governance with built-in observability, usage & cost management, and compliance controls. Meet EU AI Act, ISO/IEC 42001, NIST AI RMF, and California AI regulations.",
      sections: [
        {
          name: "Visibility",
          categories: [
            {
              category: "Discovery, Observability & Productivity tracking",
              icon: Activity,
              items: [
                "End-to-end tracing",
                "Performance analytics",
                "Real-time monitoring",
                "Automated incident response",
              ],
            },
            {
              category: "Usage and ROI Management",
              icon: DollarSign,
              items: [
                "Token usage monitoring",
                "Cost per customer query",
                "Contract optimization",
                "ROI analytics dashboard",
              ],
            },
          ],
        },
        {
          name: "Govern",
          categories: [
            {
              category: "AI Governance & Compliance",
              icon: FileCheck,
              items: [
                "AI Policy Management",
                "AI Compliance monitoring",
                "Evidence Collections",
                "EU AI Act, NIST AI RMF, ISO/IEC 42001, California AI regulations",
              ],
            },
            {
              category: "Risk Incident Response",
              icon: Lock,
              items: [
                "PII detection & protection",
                "Security guardrails",
                "Audit trail management",
                "Risk scoring & alerting",
              ],
            },
          ],
        },
      ],
      cta: "Explore ANTS Platform",
      ctaHref: "/docs/aigovernance",
      accent: "text-purple-500",
      bgAccent: "bg-purple-500/10 border-purple-500/20",
    },
  ],
};
