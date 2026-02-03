import { ADVANCED_TOPICS } from "@/content/advanced";
import { EXPERT_TOPICS } from "@/content/expert";
import { GLOSSARY_TERMS } from "@/content/glossary";
import { KNOWLEDGE_SOURCES } from "@/content/knowledge";
import { OVERVIEW_HIGHLIGHTS } from "@/content/site";

export type ChatCitation = {
  title: string;
  url?: string;
};

export type ChatResponse = {
  answer: string;
  citations: ChatCitation[];
  mode: "local" | "external" | "mixed";
};

type KnowledgeEntry = {
  title: string;
  content: string;
  url?: string;
  source: "site" | "external";
};

const tokenize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

const buildKnowledgeBase = (): KnowledgeEntry[] => {
  const glossaryEntries = GLOSSARY_TERMS.map((term) => ({
    title: term.term,
    content: `${term.definition} ${term.whyItMatters}`,
    source: "site" as const,
  }));

  const overviewEntries = OVERVIEW_HIGHLIGHTS.map((item) => ({
    title: item.title,
    content: item.summary,
    source: "site" as const,
  }));

  const advancedEntries = ADVANCED_TOPICS.map((topic) => ({
    title: topic.title,
    content: topic.summary,
    source: "site" as const,
  }));

  const expertEntries = EXPERT_TOPICS.map((topic) => ({
    title: topic.title,
    content: topic.summary,
    source: "site" as const,
  }));

  const externalEntries = KNOWLEDGE_SOURCES.map((source) => ({
    title: source.title,
    content: source.summary,
    url: source.url,
    source: "external" as const,
  }));

  return [
    ...glossaryEntries,
    ...overviewEntries,
    ...advancedEntries,
    ...expertEntries,
    ...externalEntries,
  ];
};

const scoreEntry = (entry: KnowledgeEntry, tokens: string[]) => {
  const contentTokens = tokenize(entry.title + " " + entry.content);
  return tokens.reduce(
    (score, token) => score + (contentTokens.includes(token) ? 1 : 0),
    0
  );
};

export const getChatResponse = (question: string): ChatResponse => {
  const tokens = tokenize(question);
  const knowledge = buildKnowledgeBase();
  const scored = knowledge
    .map((entry) => ({ entry, score: scoreEntry(entry, tokens) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  if (scored.length === 0) {
    return {
      answer:
        "I can help with AI basics, terminology, and how AI fits into modern work. Try asking about a concept like prompt design, RAG, or AI governance.",
      citations: [],
      mode: "local",
    };
  }

  const citations = scored.map((item) => ({
    title: item.entry.title,
    url: item.entry.url,
  }));

  const hasExternal = scored.some((item) => item.entry.source === "external");
  const hasSite = scored.some((item) => item.entry.source === "site");
  const mode = hasExternal && hasSite ? "mixed" : hasExternal ? "external" : "local";

  const summaryLines = scored.map((item) => `- ${item.entry.content}`);

  return {
    answer: `Here is a quick summary based on trusted sources:\n${summaryLines.join(
      "\n"
    )}\n\nAlways verify critical decisions and avoid sharing sensitive data.`,
    citations,
    mode,
  };
};
