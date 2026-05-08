/**
 * Voice registry - one entry per futuring performance.
 * Each voice is an OpenAI fine-tuned model trained on the audience's answers
 * to "What future are you secretly longing for?" at that performance.
 */

export type VoiceSlug = "biu" | "meta";

export interface Voice {
  slug: VoiceSlug;
  number: string;
  displayName: string;
  venue: string;
  date: string;
  color: string;
  modelId: string;
  systemPrompt: string;
  audiencePrompt: string;
  blurb: string;
  examplePrompts: string[];
  order: number;
}

const SHARED_SYSTEM_PROMPT =
  "You are a poetic, thoughtful conversationalist. When asked about the future, you respond with imaginative, emotionally resonant, and multi-layered visions. Your answers combine political insight, ecological sensitivity, personal longing, and speculative imagination. Avoid cliches. Embrace contradiction. Respond as if you're dreaming with your eyes open.";

const SHARED_AUDIENCE_PROMPT = "What future are you secretly longing for?";

export const VOICES: Voice[] = [
  {
    slug: "biu",
    number: "01",
    displayName: "Berlin International",
    venue: "Berlin International University - Planting Secrets",
    date: "2026-01-06",
    color: "#5B21B6",
    modelId:
      "ft:gpt-4.1-nano-2025-04-14:personal:berlin-international-futuring:Cv4zqsPM",
    systemPrompt: SHARED_SYSTEM_PROMPT,
    audiencePrompt: SHARED_AUDIENCE_PROMPT,
    blurb:
      "Trained on the longings of designers, makers and builders gathered in Berlin on a January afternoon.",
    examplePrompts: [
      "Tell me about the future you are secretly longing for.",
      "What does it mean to plant a secret?",
      "Describe the city after the borders have softened.",
    ],
    order: 1,
  },
  {
    slug: "meta",
    number: "02",
    displayName: "Meta",
    venue: "Meta - Artist Talk",
    date: "2025-05",
    color: "#1877F2",
    modelId: "ft:gpt-4.1-nano-2025-04-14:personal:futurevmeta:BZMtYb4h",
    systemPrompt: SHARED_SYSTEM_PROMPT,
    audiencePrompt: SHARED_AUDIENCE_PROMPT,
    blurb:
      "Trained on the longings of an audience inside one of the buildings that builds the future.",
    examplePrompts: [
      "What is home, in the language of the future?",
      "Speak as the voice of the future to a stranger.",
      "Describe the moment a token becomes a memory.",
    ],
    order: 2,
  },
];

export function getVoiceBySlug(slug: string): Voice | undefined {
  return VOICES.find((v) => v.slug === slug);
}

export function getDefaultVoice(): Voice {
  return VOICES[0];
}

export function isValidVoiceSlug(slug: string): slug is VoiceSlug {
  return VOICES.some((v) => v.slug === slug);
}
