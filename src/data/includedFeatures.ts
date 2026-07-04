import {
  Zap,
  Eye,
  GitBranch,
  BarChart3,
  Users,
  Download,
  HeadphonesIcon,
  Lock,
  Gauge,
  FileText,
  AlertTriangle,
  FileCheck,
} from "lucide-react";

export const includedFeaturesContent = {
  header: {
    title: "Included Features (All Plans)",
    description: "Where We Shine Our Advanced AI Agent Management Capabilities",
  },
  features: [
    {
      icon: FileText,
      title: "AI Agent Discovery",
      description:
        "End-to-end discovery and real-time inventory management of first-, second-, and third-party AI agents across the enterprise, including Shadow AI systems.",
      status: "available",
    },
    {
      icon: AlertTriangle,
      title: "AI Policies",
      description:
        "Continuously scans LLM inputs and outputs using an integrated evaluator to identify potential PII, PCI, HIPAA, and other sensitive data exposures. Provides proactive risk scoring and alerting based on real-time I/O traces.",
      status: "available",
    },
    {
      icon: FileCheck,
      title: "AI Compliance",
      description:
        "Generates comprehensive compliance/BOM reports for EU AI and CA AI Acts, NIST RMF, ISO 42001 and more, detailing every agent's lifecycle — including creation date, ownership, data access scope, transaction volumes, activity status, and open CVEs.",
      status: "available",
    },
    {
      icon: Zap,
      title: "LLM Cost Optimizer",
      description:
        "Optimize LLM costs, recommend best models for AI Agents, ensure reliability, and integrate with Slack/Jira for developer notifications.",
      status: "available",
    },
    {
      icon: Gauge,
      title: "LLM Latency Optimizer",
      description:
        "Monitors and fine-tunes model routing to minimize response times across workloads.",
      status: "available",
    },
    {
      icon: Lock,
      title: "AI Governance",
      description:
        "Enterprise-grade AI governance delivering continuous risk monitoring, drift detection, and policy-driven escalation across AI systems",
      status: "available",
    },
    {
      icon: Eye,
      title: "LLM Application & Agent Tracing",
      description:
        "Traces & Graphs, Session Tracking, User Tracking, Token & Cost Tracking, SDKs, OpenTelemetry, Proxy Logging, Multi-modal (beta)",
      status: "available",
    },
    {
      icon: GitBranch,
      title: "Prompt Management",
      description:
        "Versioning, Fetching, Release Management, Composability, Caching, Playground, Experiments, Webhooks & Slack",
      status: "available",
    },
    {
      icon: BarChart3,
      title: "Evaluation",
      description:
        "Datasets, Remote & Native Runs, Evaluation Scores, User Feedback, Human Annotation & Queues, LLM-as-Judge",
      status: "available",
    },
    {
      icon: Users,
      title: "Collaboration",
      description:
        "Unlimited Projects, User scaling via credits, RBAC (Enterprise)",
      status: "available",
    },
    {
      icon: Download,
      title: "Exports & API",
      description:
        "Batch Export via UI, PostHog Integration, Public API (rate-limited)",
      status: "available",
    },
    {
      icon: HeadphonesIcon,
      title: "Support",
      description:
        "Community & Chat; Enterprise adds SLA, Private Slack, Dedicated Engineer",
      status: "available",
    },
    {
      icon: Lock,
      title: "Security & Compliance",
      description:
        "Data Region (US/EU), Data Masking, SSO, Enterprise SSO, SOC2, ISO27001, GDPR DPA, HIPAA (Enterprise)",
      status: "coming-soon",
    },
  ],
};
