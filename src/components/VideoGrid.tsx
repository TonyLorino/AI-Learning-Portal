import VideoGallery from "@/components/VideoGallery";
import { getYouTubeLearningVideos } from "@/lib/youtube";

export default async function VideoGrid() {
  const result = await getYouTubeLearningVideos();

  return <VideoGallery videos={result.items} source={result.source} />;
}
