export interface Project {
  id: string;
  title: string;
  /** Short hook shown under the title — one clause, no period. */
  tagline: string;
  description: string;
  techStack: string[];
  period?: string;
  award?: string;
  /** Featured projects span the full grid width and lead the section. */
  featured?: boolean;
  /** Shown in order. The first one stretches to fill the featured card. */
  images?: Array<{ src: string; alt: string; width: number; height: number }>;
  links?: Array<{ label: string; url: string }>;
  /** See the note on Experience.draft — renders a loud "NEEDS CONTENT" badge. */
  draft?: boolean;
}

// Featured first, then projects with visuals, then text-only (which span the full row).
export const projects: Project[] = [
  {
    id: "synthgrasp",
    title: "SynthGrasp",
    tagline: "one screenshot in, robot training data out",
    description:
      "Turns a single image into a physics-aware simulation in under a minute. Vision-based object detection reads the scene, a world model generates the 3D environment, and five grasp types are scored per object to find what a robot could actually pick up.",
    techStack: ["Claude Vision", "Marble API", "Three.js", "Rapier"],
    period: "Mar. 2026",
    award: "World Labs × Lovable Hackathon — 1st Place",
    featured: true,
    images: [
      {
        src: "/images/projects/synthgrasp-scene.webp",
        alt: "Input scene: a wood-panelled living room generated as a 3D world",
        width: 1200,
        height: 642,
      },
      {
        src: "/images/projects/synthgrasp-grasps.webp",
        alt: "SynthGrasp output for that room: a ceramic mug scored 62% for a wrap grasp and a TV remote scored 48% for a pinch grasp",
        width: 1200,
        height: 400,
      },
    ],
    links: [
      { label: "Code", url: "https://github.com/arjunk820/synthgrasp" },
      {
        label: "Write-up",
        url: "https://www.linkedin.com/posts/arjun-kantamsetty-820_this-weekend-abhi-tripathi-and-i-took-1st-activity-7444759914721251328-uLsT",
      },
    ],
  },
  {
    id: "upright",
    title: "Upright",
    tagline: "posture monitoring that learns your desk setup",
    description:
      "A posture-monitoring desktop app that collects anonymized session data to deliver personalized posture insights, shipped to 500+ weekly active users. Pose detection runs on-device, so video never leaves your computer. I have since shut it down; the demo shows how it worked.",
    techStack: ["React", "TypeScript", "Go", "AWS"],
    period: "Oct. 2025 – Mar. 2026",
    images: [
      {
        src: "/images/projects/upright.webp",
        alt: "Upright home page with the line “Sit smarter, work harder”",
        width: 1200,
        height: 600,
      },
    ],
    links: [{ label: "Demo", url: "https://app.arcade.software/share/N9dFjg4aeWhAkvqBv7Iq" }],
  },
  {
    id: "truecaption",
    title: "TrueCaption",
    tagline: "ASR that actually understands STEM lectures",
    description:
      "An end-to-end platform built around a fine-tuned ASR model (60% → 95% accuracy) that transcribes STEM lectures with domain-specific terminology, addressing a hidden accessibility barrier in education. Presented to an audience of 500+.",
    techStack: ["Hugging Face", "Next.js", "AWS"],
    period: "Feb. 2025",
    award: "JumboHack — Best Overall Hack & Education Track Winner",
    images: [
      {
        src: "/images/projects/truecaption.webp",
        alt: "TrueCaption home page with the headline “Accurate captions for STEM lectures”",
        width: 1200,
        height: 600,
      },
    ],
    links: [
      { label: "Site", url: "https://truecaption.vercel.app/" },
      { label: "Devpost", url: "https://devpost.com/software/truecaption" },
    ],
  },
  {
    id: "opscopilot",
    title: "OpsCopilot",
    tagline: "multi-agent incident response for on-call engineers",
    description:
      "A multi-agent AI system that plugs into incident management and observability tooling to help on-call engineers detect, diagnose, and resolve production issues faster.",
    techStack: ["Python", "Go", "Gradio", "Docker", "Kubernetes", "PostgreSQL"],
    period: "Aug. 2025",
    award: "WEX AI Hackathon — 3rd Place, Developer Track",
  },
];
