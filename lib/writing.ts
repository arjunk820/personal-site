import { site } from "@/lib/site";

export interface Writing {
  title: string;
  kind: "Article" | "Post";
  date: string;
  summary: string;
  url: string;
}

// Hand-picked, newest first after the lead article. Keep it to three or four.
export const writing: Writing[] = [
  {
    title: "Developing evals before you have users or data",
    kind: "Article",
    date: "Dec. 2026",
    summary:
      "How I build evals when client data is off limits: synthetic cases weighted toward the edge cases, must-pass safeguards, and scorers that get tested too.",
    url: `${site.links.x}/status/2130679186771595288`,
  },
  {
    title: "Being hand-wavy hurts",
    kind: "Post",
    date: "Dec. 2026",
    summary:
      "Forward deployed engineers should explain how something works as if the person asking already knows the answer.",
    url: `${site.links.x}/status/2135409468792057993`,
  },
  {
    title: "REINFORCE from scratch, and why it crashed",
    kind: "Post",
    date: "Dec. 2026",
    summary:
      "My CartPole agent learned to play a perfect game, then fell apart. I think my scoring was punishing good moves near the time limit.",
    url: `${site.links.x}/status/2134395128374812878`,
  },
];
