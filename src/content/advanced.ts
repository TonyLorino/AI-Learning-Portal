import type { LearningLevel, TopicTag } from "./taxonomy";

export type TopicCard = {
  title: string;
  summary: string;
  level: LearningLevel;
  topics: TopicTag[];
};

export const ADVANCED_TOPICS: TopicCard[] = [
  {
    title: "Prompt strategies",
    summary: "System, user, and tool prompts with structured constraints.",
    level: "advanced",
    topics: ["prompting", "evaluation"],
  },
  {
    title: "Evaluation basics",
    summary: "Use eval sets, rubrics, and error analysis to measure quality.",
    level: "advanced",
    topics: ["evaluation"],
  },
  {
    title: "Security and compliance",
    summary: "Understand data handling, privacy boundaries, and policy checks.",
    level: "advanced",
    topics: ["security", "governance"],
  },
  {
    title: "RAG foundations",
    summary: "Ground answers using curated knowledge sources and citations.",
    level: "advanced",
    topics: ["rag", "data"],
  },
];
