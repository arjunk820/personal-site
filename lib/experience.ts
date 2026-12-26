export interface Experience {
  company: string;
  role: string;
  period: string;
  location?: string;
  /** Optional one-line framing of what the company does, for readers who don't know it. */
  context?: string;
  description: string[];
  /**
   * Marks an entry as unfinished. Draft entries render with a loud amber
   * "NEEDS CONTENT" badge so a placeholder can never ship unnoticed.
   */
  draft?: boolean;
}

// Newest first.
export const experiences: Experience[] = [
  {
    company: "Adé AI",
    role: "Forward Deployed Software Engineer",
    period: "Sep. 2026 – Present",
    location: "New York, NY",
    context: "AI engineering services for enterprises and startups.",
    description: [
      "Building an AI agent that runs a client’s day-to-day operations.",
      "Developed an eval approach that needs no client production data: synthetic cases weighted toward edge cases, must-pass safeguards, and scorers checked against planted defects.",
    ],
  },
  {
    company: "Codes Health",
    role: "Founding Engineer",
    period: "Mar. 2026 – Jul. 2026",
    location: "New York, NY",
    context: "Medical record retrieval. I worked in TypeScript and PostgreSQL.",
    description: [
      "Cut turnaround by 5–10 days on half of all cases with a pipeline that matches records requests to 6,000+ providers, combining exact geographic and fuzzy address matching.",
      "Built provider-specific authorizations end to end, across the internal and customer apps, cutting turnaround by 4 days on 15% of cases.",
      "Designed role-based access control for patient data, moving 150+ employees onto 10+ least-privilege roles.",
    ],
  },
  {
    company: "WEX",
    role: "AI Infrastructure Engineer",
    period: "May 2025 – Mar. 2026",
    location: "Portland, ME",
    context: "Global payments and benefits platform. I worked in Python.",
    description: [
      "Led development of an API that processes 15K insurance claims a day. Date-of-service accuracy rose from 70% to 85%, and claims decided without manual review rose from 30% to 50%. The work earned a 2026 BIG Innovation Award.",
      "Enabled distributed model training across EKS, AKS and SageMaker on autoscaling Kubernetes infrastructure (Karpenter, Ray).",
      "Built an observability stack with Helm, Kubernetes and ArgoCD, covering every environment for services that support millions of customers.",
      "Led company-wide training on building AI applications with RAG and multi-agent workflows, reaching 200+ engineers.",
    ],
  },
  {
    company: "BPRHub",
    role: "AI Engineering Intern",
    period: "Feb. 2025 – Jul. 2025",
    location: "San Francisco, CA",
    context: "Compliance platform for manufacturers. Part-time from May.",
    description: [
      "Built an agentic system that pre-fills compliance documents, speeding up clients’ policy audits by 45%.",
      "Sped up RAG inference through batching and by benchmarking embedding models and vector databases.",
    ],
  },
];
