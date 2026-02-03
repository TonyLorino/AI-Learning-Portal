export type LearningLevel = "beginner" | "intermediate" | "advanced" | "expert";

export type AudienceRole =
  | "pm"
  | "analyst"
  | "sales"
  | "engineer"
  | "leadership";

export type TopicTag =
  | "foundations"
  | "prompting"
  | "evaluation"
  | "security"
  | "ethics"
  | "data"
  | "rag"
  | "agents"
  | "governance"
  | "tooling"
  | "productivity";

export const TOPIC_LABELS: Record<TopicTag, string> = {
  foundations: "Foundations",
  prompting: "Prompting",
  evaluation: "Evaluation",
  security: "Security",
  ethics: "Ethics",
  data: "Data",
  rag: "Retrieval (RAG)",
  agents: "Agents",
  governance: "Governance",
  tooling: "Tooling",
  productivity: "Productivity",
};
