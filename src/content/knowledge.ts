import type { LearningLevel, TopicTag } from "./taxonomy";

export type KnowledgeSource = {
  id: string;
  title: string;
  summary: string;
  url?: string;
  level: LearningLevel;
  topics: TopicTag[];
};

export const KNOWLEDGE_SOURCES: KnowledgeSource[] = [
  {
    id: "openai-best-practices",
    title: "Prompting best practices",
    summary:
      "Clear instructions, examples, and evaluation loops improve reliability.",
    url: "https://platform.openai.com/docs/guides/prompting",
    level: "intermediate",
    topics: ["prompting", "evaluation"],
  },
  {
    id: "nist-ai-rmf",
    title: "NIST AI Risk Management Framework",
    summary:
      "A structured approach to identifying, assessing, and mitigating AI risk.",
    url: "https://www.nist.gov/itl/ai-risk-management-framework",
    level: "advanced",
    topics: ["governance", "security", "ethics"],
  },
  {
    id: "google-ml-crash",
    title: "Machine Learning Crash Course",
    summary: "Foundational ML concepts and terminology for beginners.",
    url: "https://developers.google.com/machine-learning/crash-course",
    level: "beginner",
    topics: ["foundations", "data"],
  },
  {
    id: "rag-patterns",
    title: "RAG patterns overview",
    summary:
      "Retrieval pipelines improve accuracy by grounding responses in sources.",
    level: "advanced",
    topics: ["rag", "data"],
  },
];
