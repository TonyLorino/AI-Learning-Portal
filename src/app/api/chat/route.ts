import { NextResponse } from "next/server";
import { getChatResponse } from "@/lib/chatbot";

type ChatRequest = {
  question?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as ChatRequest;
  const question = body.question?.trim();

  if (!question) {
    return NextResponse.json(
      { error: "Please provide a question." },
      { status: 400 }
    );
  }

  const result = getChatResponse(question);
  return NextResponse.json(result);
}
