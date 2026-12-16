import { createGroq } from "@ai-sdk/groq";
import { createOpenAI } from "@ai-sdk/openai";
import { LanguageModelV4 } from "@ai-sdk/provider";
import { env } from "@/env";


const groqClient = createGroq({
  apiKey: env.GROQ_API_KEY,
});

const openaiClient = createOpenAI({
  apiKey: env.OPENAI_API_KEY,
});

export function getModel(email: string): LanguageModelV4  {
  switch (env.LLM_MODEL) {
    case "openai":
      return openaiClient("gpt-4o");

    case "groq":
      return groqClient("qwen/qwen3-32b");
  }
}
