# Future Voices

Chat with the fine-tuned voices from each futuring performance.

At each performance, the audience answers one question - "What future are you secretly longing for?" - and their answers are fine-tuned, live, into a model that becomes the voice of that audience's future.

This project is a single home for all those voices. Each card on the landing page is one performance; clicking through opens a chat with the voice trained that night.

## Stack

- Next.js 14 (App Router) + TypeScript
- OpenAI SDK + Vercel `ai` package (edge streaming)
- Cargo fonts (Standard, Diatype Variable, Diatype Mono Variable, Terminal Grotesque) - oulipo brand

## Local development

```bash
npm install
cp .env.example .env.local   # then add your OPENAI_API_KEY
npm run dev
```

## Adding a new voice

Edit [src/lib/models.ts](src/lib/models.ts). One entry per performance. The fine-tuned model ID, the venue, the date, an accent color, and a short blurb are all you need.

## Submission tool

The live audience-submission tool used during performances lives at [future-seeking-berlin-international.vercel.app](https://future-seeking-berlin-international.vercel.app/).
