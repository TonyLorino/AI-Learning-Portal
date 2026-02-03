import type { LearningLevel, TopicTag } from "./taxonomy";

export type GlossaryTerm = {
  term: string;
  definition: string;
  whyItMatters: string;
  level: LearningLevel;
  topics: TopicTag[];
};

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "Artificial Intelligence (AI)",
    definition:
      "Systems that perform tasks requiring human-like reasoning, perception, or language.",
    whyItMatters: "AI helps automate and augment work across roles and teams.",
    level: "beginner",
    topics: ["foundations"],
  },
  {
    term: "Large Language Model (LLM)",
    definition:
      "A model trained on large text datasets to generate and understand language.",
    whyItMatters: "LLMs power chatbots, drafting tools, and analysis workflows.",
    level: "beginner",
    topics: ["foundations"],
  },
  {
    term: "Prompt",
    definition: "The input or instruction given to an AI system.",
    whyItMatters: "Prompts steer outputs and improve reliability.",
    level: "beginner",
    topics: ["prompting"],
  },
  {
    term: "Hallucination",
    definition: "When an AI system produces incorrect or fabricated information.",
    whyItMatters: "Understanding this risk helps teams validate and verify outputs.",
    level: "beginner",
    topics: ["evaluation", "ethics"],
  },
  {
    term: "Retrieval-Augmented Generation (RAG)",
    definition:
      "Combines search with generation so answers cite retrieved sources.",
    whyItMatters: "Improves accuracy and enables up-to-date knowledge.",
    level: "advanced",
    topics: ["rag", "data", "governance"],
  },
  {
    term: "Embedding",
    definition: "A numerical representation of text used for similarity search.",
    whyItMatters: "Enables fast retrieval and semantic search for AI systems.",
    level: "intermediate",
    topics: ["data", "rag"],
  },
  {
    term: "Fine-tuning",
    definition: "Training a model further on specialized data for a specific task.",
    whyItMatters: "Improves performance for narrow domains or workflows.",
    level: "advanced",
    topics: ["data", "evaluation"],
  },
  {
    term: "Agent",
    definition:
      "An AI system that plans and executes multi-step tasks with tools.",
    whyItMatters: "Agents can orchestrate workflows and improve productivity.",
    level: "expert",
    topics: ["agents", "tooling"],
  },
  {
    term: "Governance",
    definition:
      "Policies and controls that guide responsible AI use across the org.",
    whyItMatters: "Protects data, ensures compliance, and manages risk.",
    level: "intermediate",
    topics: ["governance", "security"],
  },
];
