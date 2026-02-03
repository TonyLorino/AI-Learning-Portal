import { FALLBACK_VIDEOS, YOUTUBE_QUERY_RULES } from "@/content/youtube";

const YOUTUBE_API_BASE = "https://www.googleapis.com/youtube/v3";

type YouTubeSearchItem = {
  id: { videoId?: string };
  snippet?: {
    title?: string;
    channelTitle?: string;
    publishedAt?: string;
  };
};

type YouTubeVideoItem = {
  id?: string;
  snippet?: {
    title?: string;
    channelTitle?: string;
    publishedAt?: string;
  };
  contentDetails?: {
    duration?: string;
  };
};

const getApiKey = (): string | undefined => process.env.YOUTUBE_API_KEY;

const toIsoDuration = (value?: string): string | undefined => value;

const fetchJson = async (url: string) => {
  const response = await fetch(url, { next: { revalidate: 3600 } });
  if (!response.ok) {
    throw new Error(`YouTube API error: ${response.status}`);
  }
  return response.json();
};

const buildSearchUrl = (query: string, maxResults: number, apiKey: string) => {
  const params = new URLSearchParams({
    key: apiKey,
    part: "snippet",
    type: "video",
    maxResults: String(maxResults),
    q: query,
    safeSearch: "strict",
    relevanceLanguage: "en",
  });
  return `${YOUTUBE_API_BASE}/search?${params.toString()}`;
};

const buildVideosUrl = (ids: string[], apiKey: string) => {
  const params = new URLSearchParams({
    key: apiKey,
    part: "snippet,contentDetails",
    id: ids.join(","),
  });
  return `${YOUTUBE_API_BASE}/videos?${params.toString()}`;
};

export const getYouTubeLearningVideos = async () => {
  const apiKey = getApiKey();
  if (!apiKey) {
    return { items: FALLBACK_VIDEOS, source: "fallback" as const };
  }

  const results = await Promise.all(
    YOUTUBE_QUERY_RULES.map(async (rule) => {
      const searchUrl = buildSearchUrl(rule.query, rule.maxResults, apiKey);
      const searchResponse = await fetchJson(searchUrl);
      const items: YouTubeSearchItem[] = searchResponse.items ?? [];
      const ids = items
        .map((item) => item.id?.videoId)
        .filter((id): id is string => Boolean(id));

      if (ids.length === 0) {
        return [];
      }

      const videosUrl = buildVideosUrl(ids, apiKey);
      const videoResponse = await fetchJson(videosUrl);
      const videoItems: YouTubeVideoItem[] = videoResponse.items ?? [];

      return videoItems.map((item) => ({
        id: item.id ?? "",
        title: item.snippet?.title ?? "Untitled",
        channel: item.snippet?.channelTitle ?? "Unknown",
        url: item.id ? `https://www.youtube.com/watch?v=${item.id}` : "",
        level: rule.level,
        duration: toIsoDuration(item.contentDetails?.duration),
        publishedAt: item.snippet?.publishedAt,
      }));
    })
  );

  return { items: results.flat(), source: "youtube" as const };
};
