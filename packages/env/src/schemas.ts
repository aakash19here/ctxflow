import { z } from "zod";

export const nodeEnv = z
  .enum(["development", "production", "test"])
  .default("development");

export const db = {
  DATABASE_URL: z.url(),
};

export const ratelimit = {
  UPSTASH_REDIS_REST_URL: z.url(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1),
};

export const auth = {
  NODE_ENV: nodeEnv,
  BETTER_AUTH_SECRET: z.string().min(1),
  BETTER_AUTH_URL: z.url(),
  CORS_ORIGIN: z
    .string()
    .default("")
    .transform((value) =>
      value
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean)
    ),
  AUTH_COOKIE_DOMAIN: z.string().default(".ctxflow.example.com"),
  AUTH_EMAIL_FROM: z.string().default("noreply@ctxflow.example.com"),
  RESEND_API_KEY: z.string().min(1),
};

export const rpc = {
  FIRECRAWL_API_KEY: z.string().min(1),
  UPSTASH_VECTOR_REST_URL: z.url(),
  UPSTASH_VECTOR_REST_TOKEN: z.string().min(1),
  DATABUDDY_WEBSITE_ID: z.string().optional(),
};

export const web = {
  NEXT_PUBLIC_SERVER_URL: z.url(),
  NEXT_PUBLIC_CHAT_API_URL: z.string().default("/api/chat"),
};

export const webRuntimeEnv = {
  NEXT_PUBLIC_SERVER_URL: process.env.NEXT_PUBLIC_SERVER_URL,
  NEXT_PUBLIC_CHAT_API_URL: process.env.NEXT_PUBLIC_CHAT_API_URL,
};
