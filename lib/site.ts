/**
 * Single source of truth for identity, links, and the headline numbers.
 * Empty strings are treated as "not set" and are skipped in the UI.
 */
export const site = {
  name: "Arjun Kantamsetty",
  role: "Forward Deployed Software Engineer",
  company: "Adé\u00a0AI", // non-breaking space keeps the name on one line
  location: "New York, NY",
  email: "arjunkan2003@gmail.com",

  // Plain facts, used in the hero, the meta description and the link-preview card.
  intro:
    "I build custom AI for enterprises and startups. Before this, I worked on insurance claims, medical records and factory compliance.",

  // The bare domain redirects to www, so link previews and canonicals use www.
  url: "https://www.arjunkantamsetty.me",

  links: {
    github: "https://github.com/arjunk820",
    x: "https://x.com/onetoarjun",
    linkedin: "https://linkedin.com/in/arjun-kantamsetty-820",
    soundcloud: "", // TODO: add SoundCloud URL
    instagram: "", // TODO: add Instagram URL
  },
} as const;

/** Engineering profiles, in display order. */
export const profiles = [
  { label: "x", url: site.links.x },
  { label: "github", url: site.links.github },
  { label: "linkedin", url: site.links.linkedin },
];

/** Proof points under the hero. Each one is backed by an entry in experience.ts or projects.ts. */
export const highlights = [
  { value: "15K / day", label: "insurance claims processed by the auto-adjudication API I led at WEX" },
  { value: "200+", label: "engineers trained on building AI applications" },
  { value: "1st place", label: "World Labs × Lovable hackathon, for SynthGrasp" },
];

export const education = {
  school: "Tufts University",
  degree: "B.S. Computer Science, Minor in Mathematics",
  period: "Sep. 2021 – May 2025",
  location: "Medford, MA",
};

/** Grouped toolkit. Edit freely — this is the fastest section to keep current. */
export const stack: Array<{ group: string; items: string[] }> = [
  {
    group: "Languages",
    items: ["Python", "TypeScript", "Go", "SQL"],
  },
  {
    group: "AI & ML",
    items: ["LangGraph", "LangChain", "Hugging Face", "Ray", "SageMaker", "RAG", "Multi-agent", "Evals"],
  },
  {
    group: "Infrastructure",
    items: ["AWS", "Kubernetes", "EKS", "AKS", "Karpenter", "Terraform", "Docker", "ArgoCD", "Helm"],
  },
  {
    group: "Product",
    items: ["Next.js", "React", "FastAPI", "PostgreSQL", "S3", "Tailwind"],
  },
];
