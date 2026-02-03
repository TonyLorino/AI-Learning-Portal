export type HistoryEvent = {
  year: string;
  title: string;
  summary: string;
};

export const AI_HISTORY: HistoryEvent[] = [
  {
    year: "1956",
    title: "Dartmouth workshop",
    summary: "The term AI is coined, launching the field of study.",
  },
  {
    year: "2012",
    title: "Deep learning resurgence",
    summary: "Large neural networks drive breakthroughs in vision tasks.",
  },
  {
    year: "2018",
    title: "Transformer models",
    summary: "Attention-based models improve language understanding.",
  },
  {
    year: "2020-2023",
    title: "Foundation models",
    summary: "Large-scale models enable general-purpose AI tools.",
  },
  {
    year: "Today",
    title: "AI in everyday work",
    summary: "AI assistants and copilots expand productivity across roles.",
  },
];
