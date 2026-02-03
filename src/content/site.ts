import type { AudienceRole, LearningLevel, TopicTag } from "./taxonomy";

export type NavItem = {
  label: string;
  href: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Overview", href: "/overview" },
  { label: "Glossary", href: "/glossary" },
  { label: "Learning Path", href: "/learning-path" },
  { label: "Advanced", href: "/advanced" },
  { label: "Expert", href: "/expert" },
  { label: "Chatbot", href: "/chatbot" },
];

export type RoleCard = {
  role: AudienceRole;
  title: string;
  summary: string;
  examples: string[];
};

export const ROLE_CARDS: RoleCard[] = [
  {
    role: "pm",
    title: "Product managers",
    summary: "Scope AI features, write better requirements, and validate user value.",
    examples: ["User research synthesis", "PRD drafts", "Risk assessments"],
  },
  {
    role: "analyst",
    title: "Analysts",
    summary: "Accelerate analysis, automate recurring reports, and explore insights.",
    examples: ["Data summaries", "Trend detection", "Insight briefs"],
  },
  {
    role: "sales",
    title: "Sales and marketing",
    summary: "Personalize outreach, draft collateral, and focus on high-impact work.",
    examples: ["Email drafts", "Call summaries", "Proposal outlines"],
  },
  {
    role: "engineer",
    title: "Engineers",
    summary: "Boost delivery speed while keeping quality and safety high.",
    examples: ["Code review help", "Test generation", "Architecture notes"],
  },
];

export type SectionHighlight = {
  id: string;
  title: string;
  summary: string;
  level: LearningLevel;
  topics: TopicTag[];
};

export const OVERVIEW_HIGHLIGHTS: SectionHighlight[] = [
  {
    id: "ai-work",
    title: "Where AI fits in modern work",
    summary:
      "Understand the difference between automation, augmentation, and decision support.",
    level: "beginner",
    topics: ["foundations", "productivity"],
  },
  {
    id: "responsible",
    title: "Responsible use",
    summary:
      "Learn guardrails for privacy, accuracy, and compliance when using AI tools.",
    level: "beginner",
    topics: ["security", "ethics", "governance"],
  },
  {
    id: "workflows",
    title: "Workflow redesign",
    summary:
      "Map tasks into AI-friendly workflows with human review checkpoints.",
    level: "intermediate",
    topics: ["tooling", "productivity"],
  },
];

export type LearningPathStep = {
  id: string;
  title: string;
  summary: string;
  level: LearningLevel;
};

export const LEARNING_PATH: LearningPathStep[] = [
  {
    id: "beginner",
    title: "Beginner: Fundamentals",
    summary: "Foundational concepts, vocabulary, and safe starter workflows.",
    level: "beginner",
  },
  {
    id: "intermediate",
    title: "Intermediate: Practical use",
    summary: "Prompting, evaluation basics, and real-world examples.",
    level: "intermediate",
  },
  {
    id: "advanced",
    title: "Advanced: Systems and safety",
    summary: "RAG, evaluation pipelines, and governance best practices.",
    level: "advanced",
  },
  {
    id: "expert",
    title: "Expert: Strategy and architecture",
    summary: "System design, agent patterns, and AI program leadership.",
    level: "expert",
  },
];
