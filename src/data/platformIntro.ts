import {
  Search,
  Shield,
} from "lucide-react";

export const platformIntroContent = {
  header: {
    title: "ANTS is the Control Layer for AI Agents & Shadow AI",
    subtitle: "The Solution",
    description:
      "Instead of reacting after problems occur, you gain continuous control over AI behavior in production.",
    image: "",
  },
  pillars: [
    {
      icon: Search,
      title: "Monitor",
      color: "emerald",
      items: [
        "Automatically discover every AI agent running across your environment",
        "Track behavior, data access, prompts, decisions, and external tool use",
        "No more blind spots",
      ],
    },
    {
      icon: Shield,
      title: "Enforce",
      color: "violet",
      items: [
        "Apply runtime security policies to AI systems",
        "Prevent sensitive data exposure",
        "Detect bias and behavioral drift",
        "Block unsafe actions before they happen",
        "Security controls run automatically",
      ],
    },
  ],
  proveSection: {
    title: "Prove",
    description: "Generate defensible records of every AI decision. When security, legal, regulators, or enterprise customers ask how an AI decision was made, you have the evidence.",
    points: [
      "Every action is traceable.",
      "Every decision is explainable.",
    ],
  },
};
