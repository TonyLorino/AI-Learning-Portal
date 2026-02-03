import type { LearningLevel } from "./taxonomy";

export type YouTubeQueryRule = {
  id: string;
  label: string;
  query: string;
  level: LearningLevel;
  maxResults: number;
};

export const YOUTUBE_QUERY_RULES: YouTubeQueryRule[] = [
  {
    id: "ai-beginner",
    label: "AI Fundamentals",
    query: "AI fundamentals beginner tutorial",
    level: "beginner",
    maxResults: 6,
  },
  {
    id: "prompting",
    label: "Prompting Basics",
    query: "prompt engineering basics tutorial",
    level: "intermediate",
    maxResults: 6,
  },
  {
    id: "rag",
    label: "RAG Systems",
    query: "retrieval augmented generation RAG tutorial",
    level: "advanced",
    maxResults: 6,
  },
  {
    id: "agents",
    label: "AI Agents",
    query: "AI agents architecture tutorial",
    level: "expert",
    maxResults: 6,
  },
];

export type LearningVideo = {
  id: string;
  title: string;
  channel: string;
  url: string;
  level: LearningLevel;
  duration?: string;
  publishedAt?: string;
};

export const FALLBACK_VIDEOS: LearningVideo[] = [
  {
    id: "intro-ai-1",
    title: "Intro to AI for Everyone",
    channel: "DeepLearningAI",
    url: "https://www.youtube.com/watch?v=2ePf9rue1Ao",
    level: "beginner",
  },
  {
    id: "ml-crash-1",
    title: "Machine Learning Crash Course",
    channel: "Google Developers",
    url: "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
    level: "beginner",
  },
  {
    id: "prompting-1",
    title: "Prompt Engineering 101",
    channel: "AssemblyAI",
    url: "https://www.youtube.com/watch?v=8x7wV7A7v6w",
    level: "intermediate",
  },
  {
    id: "rag-1",
    title: "RAG Explained",
    channel: "Pinecone",
    url: "https://www.youtube.com/watch?v=2VJj2W6Vw4c",
    level: "advanced",
  },
  {
    id: "agents-1",
    title: "AI Agents: From Basics to Systems",
    channel: "LangChain",
    url: "https://www.youtube.com/watch?v=jx8i4xwX0W4",
    level: "expert",
  },
];
