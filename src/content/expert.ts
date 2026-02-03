import type { LearningLevel, TopicTag } from "./taxonomy";

export type ExpertTopicCard = {
  title: string;
  summary: string;
  level: LearningLevel;
  topics: TopicTag[];
};

export const EXPERT_TOPICS: ExpertTopicCard[] = [
  {
    title: "System design patterns",
    summary: "Architect AI systems with latency, reliability, and safety in mind.",
    level: "expert",
    topics: ["agents", "tooling", "governance"],
  },
  {
    title: "RAG vs fine-tuning",
    summary: "Choose the right approach for knowledge grounding and scale.",
    level: "expert",
    topics: ["rag", "data", "evaluation"],
  },
  {
    title: "Agent safety",
    summary: "Design guardrails, tool permissions, and escalation policies.",
    level: "expert",
    topics: ["agents", "security", "governance"],
  },
  {
    title: "AI program leadership",
    summary: "Define success metrics, operating model, and adoption strategy.",
    level: "expert",
    topics: ["governance", "productivity"],
  },
];
