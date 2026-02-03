"use client";

import { useState } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type ChatResponse = {
  answer: string;
  citations: { title: string; url?: string }[];
  mode: "local" | "external" | "mixed";
};

const SUGGESTIONS = [
  "What is RAG and when should we use it?",
  "Explain AI governance in simple terms.",
  "How can AI help analysts and PMs?",
  "What are the risks of AI hallucinations?",
];

export default function ChatbotPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Ask me about AI concepts, how AI fits into work, or anything from this site.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [citations, setCitations] = useState<ChatResponse["citations"]>([]);

  const submitQuestion = async (question: string) => {
    if (!question.trim()) return;

    setIsLoading(true);
    setMessages((prev) => [...prev, { role: "user", content: question }]);
    setInput("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = (await response.json()) as ChatResponse & { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Something went wrong.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.answer },
      ]);
      setCitations(data.citations);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            error instanceof Error ? error.message : "Unable to answer right now.",
        },
      ]);
      setCitations([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`rounded-2xl px-4 py-3 text-sm leading-6 ${
                message.role === "assistant"
                  ? "bg-slate-50 text-slate-700"
                  : "bg-slate-900 text-white"
              }`}
            >
              {message.content}
            </div>
          ))}
        </div>

        <form
          className="mt-6 flex flex-col gap-3 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            void submitQuestion(input);
          }}
        >
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask a question about AI..."
            className="w-full rounded-full border border-slate-200 px-4 py-3 text-sm focus:border-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {isLoading ? "Thinking..." : "Ask"}
          </button>
        </form>
      </div>

      <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <h3 className="text-base font-semibold text-slate-900">Suggestions</h3>
          <div className="mt-3 flex flex-col gap-2">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => void submitQuestion(suggestion)}
                className="rounded-xl border border-slate-200 px-3 py-2 text-left text-sm text-slate-600 hover:border-slate-300"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-base font-semibold text-slate-900">Sources</h3>
          {citations.length === 0 ? (
            <p className="mt-2 text-sm text-slate-500">
              Sources will appear after you ask a question.
            </p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {citations.map((citation, index) => (
                <li key={`${citation.title}-${index}`}>
                  {citation.url ? (
                    <a
                      href={citation.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-slate-900 hover:underline"
                    >
                      {citation.title}
                    </a>
                  ) : (
                    <span className="font-medium text-slate-900">
                      {citation.title}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
