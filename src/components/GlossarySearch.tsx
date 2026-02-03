"use client";

import { useMemo, useState } from "react";
import type { GlossaryTerm } from "@/content/glossary";
import type { LearningLevel } from "@/content/taxonomy";

const LEVELS: Array<LearningLevel | "all"> = [
  "all",
  "beginner",
  "intermediate",
  "advanced",
  "expert",
];

type Props = {
  terms: GlossaryTerm[];
};

export default function GlossarySearch({ terms }: Props) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<LearningLevel | "all">("all");

  const filtered = useMemo(() => {
    const text = query.toLowerCase();
    return terms.filter((term) => {
      const matchesText =
        term.term.toLowerCase().includes(text) ||
        term.definition.toLowerCase().includes(text);
      const matchesLevel = level === "all" || term.level === level;
      return matchesText && matchesLevel;
    });
  }, [level, query, terms]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search terms..."
          className="w-full rounded-full border border-slate-200 px-4 py-3 text-sm"
        />
        <div className="flex flex-wrap gap-2">
          {LEVELS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setLevel(item)}
              className={`rounded-full border px-3 py-2 text-xs uppercase tracking-wide ${
                level === item
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((term) => (
          <div
            key={term.term}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="text-xs font-semibold uppercase text-slate-400">
              {term.level}
            </div>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">
              {term.term}
            </h3>
            <p className="mt-2 text-sm text-slate-600">{term.definition}</p>
            <p className="mt-3 text-sm text-slate-500">
              {term.whyItMatters}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
