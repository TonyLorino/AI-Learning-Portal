"use client";

import { useMemo, useState } from "react";
import type { LearningVideo } from "@/content/youtube";
import type { LearningLevel } from "@/content/taxonomy";

const LEVELS: Array<LearningLevel | "all"> = [
  "all",
  "beginner",
  "intermediate",
  "advanced",
  "expert",
];

const formatLevel = (level: string) =>
  level.charAt(0).toUpperCase() + level.slice(1);

type Props = {
  videos: LearningVideo[];
  source: "youtube" | "fallback" | "error";
};

export default function VideoGallery({ videos, source }: Props) {
  const [level, setLevel] = useState<LearningLevel | "all">("all");

  const filtered = useMemo(() => {
    if (level === "all") return videos;
    return videos.filter((video) => video.level === level);
  }, [level, videos]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        {LEVELS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setLevel(item)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              level === item
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
            }`}
          >
            {formatLevel(item)}
          </button>
        ))}
      </div>

      {source !== "youtube" && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Showing curated fallback videos. Add `YOUTUBE_API_KEY` to enable live
          results.
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((video) => (
          <a
            key={video.id}
            href={video.url}
            target="_blank"
            rel="noreferrer"
            className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {formatLevel(video.level)}
            </div>
            <h3 className="mt-2 text-lg font-semibold text-slate-900 group-hover:text-slate-700">
              {video.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600">{video.channel}</p>
            {video.duration && (
              <p className="mt-1 text-xs text-slate-500">
                Duration: {video.duration}
              </p>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}
