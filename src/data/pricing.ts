export interface FeatureCategory {
  title: string;
  icon: string;
  features: string[];
}

export const pricingContent = {
  title: "Pricing",
  subtitle:
    "Pay only for what you use with our credit-based system — applied flexibly across observability, governance, policies, and evaluations.",

  plans: [
    {
      id: "enterprise",
      name: "ANTS Platform",
      badge: "Enterprise",
      description:
        "End-to-end AI governance for mission-critical, regulated workloads",
      cta: "Start a Production Pilot",
      featureCategories: [
        {
          title: "Observability & Analysis",
          icon: "activity",
          features: [
            "Agentic Observability (tracing, sessions, OpenTelemetry)",
            "Prompts & Playground",
            "AI Cost Optimizer & cost/latency analysis",
            "1st party AI agent tracing & analysis",
            "2nd & 3rd party AI agent tracing & analysis",
            "AI usage analytics & user sentiment",
          ],
        },
        {
          title: "Evaluations & Trust",
          icon: "shield",
          features: [
            "Evaluations — LLM-as-a-Judge, scores, human annotation, datasets",
            "Ants Trust Models to detect bias and ethics violations at run-time",
            "PII / PCI / HIPAA scanning",
          ],
        },
        {
          title: "Governance & Compliance",
          icon: "scale",
          features: [
            "AI Agent Discovery — inventory, Shadow AI detection",
            "AI Policies — run-time violation, guardrails & drift detection",
            "AI Compliance — ISO 42001, EU AI Act, NIST RMF, CA AI Act",
            "Risk Management Dashboard",
            "RBAC, audit logs & evidence export",
          ],
        },
        {
          title: "Integrations & Security",
          icon: "lock",
          features: [
            "Slack & Jira integrations",
            "PagerDuty & ServiceNow integrations",
            "SSO & data masking",
            "Enterprise SSO (Okta, EntraID)",
            "Custom ingestion & retention",
            "30-day data retention",
          ],
        },
      ],
      // Keep flat features for backwards compat
      features: [
        "Agentic Observability (tracing, sessions, OpenTelemetry)",
        "Prompts & Playground",
        "Evaluations — LLM-as-a-Judge, scores, human annotation, datasets",
        "AI Cost Optimizer & cost/latency analysis",
        "1st party AI agent tracing & analysis",
        "Slack & Jira integrations",
        "SSO & data masking",
        "30-day data retention",
        "AI Agent Discovery — inventory, Shadow AI detection",
        "AI Policies — run-time violation, guardrails & drift detection and enforcement",
        "AI Compliance — ISO 42001, EU AI Act, NIST RMF, CA AI Act with Risk Management Dashboard",
        "PII / PCI / HIPAA scanning",
        "AI usage analytics & user sentiment",
        "2nd & 3rd party AI agent tracing & analysis",
        "PagerDuty & ServiceNow integrations",
        "RBAC, audit logs & evidence export",
        "Enterprise SSO (Okta, EntraID)",
        "Ants Trust Models to detect bias and ethics violations at run-time",
        "Custom ingestion & retention",
      ],
      note: "For ISO auditors — please reach out for partnership opportunities.",
    },
  ],
};
