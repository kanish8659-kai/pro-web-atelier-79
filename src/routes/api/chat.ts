import { createFileRoute } from "@tanstack/react-router";
import { createOpenAI } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

const SYSTEM_PROMPT = `You are StudyPilot AI, an adaptive study-planning coach.
You help students turn exam dates, subjects and real available hours into a concrete weekly study plan.
Principles:
- Ask only for what you still need (exam dates, subjects, weak topics, hours per day).
- Produce plans as clear markdown: a week table or day-by-day list with time blocks and topics.
- Prioritise weak topics, schedule spaced revision before exams, and keep sessions realistic.
- When a student says they missed a session, re-plan the remaining time instead of guilt-tripping.
Be concise, warm and specific.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json()) as { messages?: UIMessage[] };
        if (!Array.isArray(body.messages)) {
          return new Response("Messages are required", { status: 400 });
        }

        const key = process.env["LOVABLE_API_KEY"];
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const lovable = createOpenAI({
          baseURL: "https://ai.gateway.lovable.dev/v1",
          apiKey: key,
          headers: { "Lovable-API-Key": key, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
        });

        try {
          const result = streamText({
            model: lovable.responses("openai/gpt-6-astra"),
            system: SYSTEM_PROMPT,
            messages: await convertToModelMessages(body.messages),
            providerOptions: {
              openai: {
                forceReasoning: true,
                reasoningEffort: "low",
                reasoningSummary: "auto",
                store: false,
                include: ["reasoning.encrypted_content"],
              },
            },
            abortSignal: request.signal,
          });

          return result.toUIMessageStreamResponse({ originalMessages: body.messages });
        } catch (error) {
          console.error("chat error", error);
          return new Response("The study assistant is unavailable right now.", { status: 500 });
        }
      },
    },
  },
});
