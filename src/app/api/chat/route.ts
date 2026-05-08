import OpenAI from "openai";
import { OpenAIStream, StreamingTextResponse } from "ai";
import { getVoiceBySlug, isValidVoiceSlug } from "@/lib/models";

export const runtime = "edge";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

export async function POST(req: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return new Response(
      JSON.stringify({ error: "OpenAI API key not configured" }),
      { status: 503, headers: { "Content-Type": "application/json" } },
    );
  }

  const body = await req.json();
  const { messages, voiceSlug } = body;

  if (!voiceSlug || !isValidVoiceSlug(voiceSlug)) {
    return new Response(
      JSON.stringify({
        error: `Invalid voice: ${voiceSlug}. Valid slugs: biu, meta`,
      }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }

  const voice = getVoiceBySlug(voiceSlug)!;

  const response = await openai.chat.completions.create({
    model: voice.modelId,
    stream: true,
    messages: [{ role: "system", content: voice.systemPrompt }, ...messages],
  });

  // openai@4.x stream types don't align with ai@2.x at compile time but runtime is fine
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const stream = OpenAIStream(response as any);
  return new StreamingTextResponse(stream);
}
