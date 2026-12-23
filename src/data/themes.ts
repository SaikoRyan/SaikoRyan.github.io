import { papers } from "./site";

const pick = (...starts: string[]) =>
  starts.map((s) => {
    const paper = papers.find((p) => p.title.startsWith(s));
    if (!paper) throw new Error(`No paper starts with "${s}"`);
    return paper;
  });

export const lead =
  "I study how to allocate limited resources and update decisions as new information becomes available.";

export const themes = [
  {
    name: "Running AI systems",
    papers: pick("Large-Scale LLM", "When Should AI", "CORE-DRAFT")
  },
  {
    name: "Pricing",
    papers: pick("Dynamic Pricing", "Nonparametric")
  },
  {
    name: "Learning from limited data",
    papers: pick("Direction-Aware", "The Price of Tail")
  }
];
