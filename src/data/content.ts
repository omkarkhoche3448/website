export const siteContent = {
  brand: {
    name: "ANTS Platform",
    logo: "/ants-cropped.png",
    darkLogo: "/Ants-Dark.png",
  },
  navigation: {
    items: [
      { label: "Platform", href: "#pillars" },
      { label: "Integrations", href: "#integrations" },
      { label: "Pricing", href: "#pricing" },
      { label: "Docs", href: "/docs" },
    ],
    auth: {
      signIn: { label: "Sign Up", href: "https://app.agenticants.ai" },
      demo: { label: "Contact Sales", href: "#contact" },
    },
  },
  hero: {
    title: "Get Control, Visibility, and Runtime Enforcement For AI Agents",
    subtitle: "Scale Your Autonomous AI Workforce Without Losing Control, Incurring Massive Compliance Fines, or Creating Significant Liabilities",
    bullets: [
      "Discover all AI agents",
      "Monitor agent behavior",
      "Enforce policies at runtime",
    ],
    tagline: "Runtime Control for AI Agents",
    description: "",
    cta: {
      primary: { label: "Start a Production Pilot", href: "https://app.agenticants.ai/" },
      secondary: { label: "Book a Demo", href: "#contact" },
    },
    announcement: {
      text: "Introducing Ants Platform",
      description: "",
    },
  },
  socialProof: {
    title: "Trusted by teams worldwide",
    subtitle:
      "Join thousands of developers and enterprises building the future of AI",
    metrics: [
      {
        value: "10,000+",
        label: "Active Users",
        description: "Developers and teams",
      },
      {
        value: "50+",
        label: "Countries",
        description: "Global presence",
      },
      {
        value: "99.9%",
        label: "Uptime",
        description: "Enterprise reliability",
      },
      {
        value: "$2M+",
        label: "Cost Saved",
        description: "AI infrastructure optimization",
      },
    ],
    companies: {
      title: "Powering innovation at leading companies",
      logos: [
        { name: "TechCorp", logo: "🏢" },
        { name: "DataFlow", logo: "📊" },
        { name: "AI Solutions", logo: "🤖" },
        { name: "CloudFirst", logo: "☁️" },
        { name: "InnovateLab", logo: "🔬" },
        { name: "FutureTech", logo: "🚀" },
      ],
    },
  },
  features: {
    title: "Discover, Govern, Measure, and Control AI at Scale",
    description:
      "Unify AI governance with real-time insight into risk and compliance. Align AI agents, models, and systems to enterprise KPIs through built-in agentic observability and AI governance with security posture controls.",
    cta: {
      primary: { label: "Request a Demo", href: "#contact" },
      secondary: { label: "See Pricing", href: "#pricing" },
    },
    metrics: [
      {
        value: "1000+",
        label: "AI Agents Governed and Observed Daily",
      },
      {
        value: "10M+",
        label: "Traces Evaluated",
      },
      {
        value: "100%",
        label: "Compliance Coverage (%)",
      },
    ],
  },
  challenges: {
    title: "AI is Moving Faster Than Security",
    subtitle:
      "You are adopting generative AI across your business units. What used to take a team, can now be managed by one person and a team of AI Agents. These autonomous software systems are capable of reasoning, tool usage, and execution without human intervention.",
    questions: [
      "Where are our AI agents running?",
      "What data and systems can they access?",
      "What actions can they take?",
      "How do we stop unsafe behavior?",
    ],
    regulations: [
      {
        name: "EU AI Act",
        detail: "Fines up to \u20AC35M or 7% of global turnover",
      },
      {
        name: "California AI Act",
        detail: "Introduces a fine of $1 million per violation",
      },
      {
        name: "ISO/IEC 42001",
        detail: "Becoming the benchmark for AI governance",
      },
      {
        name: "NIST AI RMF",
        detail: "Shaping enterprise AI risk controls",
      },
    ],
    bottomLine:
      "You can't govern what you can't see.",
    agitationTitle: "The Visibility Gap Is a Security Problem",
    agitationPoints: [
      "AI agents can access sensitive data.",
      "Decisions cannot be traced or explained.",
      "Enterprise security reviews stall deployments.",
      "Compliance teams cannot verify behavior.",
    ],
    agitationDrift: [
      "Prompts evolve",
      "Models update",
      "Agents drift and introduce bias",
    ],
    shadowAIQuote: "\"Shadow AI might be a bigger security risk than ransomware.\"",
  },
};

export type SiteContent = typeof siteContent;
