import { NextResponse } from "next/server";
import { getYouTubeLearningVideos } from "@/lib/youtube";

export const revalidate = 3600;

export async function GET() {
  try {
    const result = await getYouTubeLearningVideos();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { items: [], source: "error", error: (error as Error).message },
      { status: 500 }
    );
  }
}
