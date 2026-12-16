import { LangfuseSpanProcessor } from "@langfuse/otel";
import { setLangfuseTracerProvider } from "@langfuse/tracing";
import { LangfuseVercelAiSdkIntegration } from "@langfuse/vercel-ai-sdk";
import { context, createContextKey, ROOT_CONTEXT } from "@opentelemetry/api";
import { AsyncLocalStorageContextManager } from "@opentelemetry/context-async-hooks";
import { NodeTracerProvider } from "@opentelemetry/sdk-trace-node";
import { registerTelemetry } from "ai";

// Next.js bundles instrumentation.ts separately from route handlers, so the
// processor lives on globalThis to let routes flush the instance that was
// registered at startup.
const globalForLangfuse = globalThis as typeof globalThis & {
  __langfuseSpanProcessor?: LangfuseSpanProcessor;
};

export const isLangfuseConfigured = () =>
  Boolean(process.env.LANGFUSE_PUBLIC_KEY && process.env.LANGFUSE_SECRET_KEY);

// Trace attributes (user, session) and span nesting travel through the
// OpenTelemetry context. Sentry normally installs a context manager; this
// covers the case where it has not (e.g. Sentry disabled).
function ensureContextManager() {
  const probe = createContextKey("langfuse-context-probe");
  const hasContextManager = context.with(
    ROOT_CONTEXT.setValue(probe, true),
    () => context.active().getValue(probe) === true
  );

  if (!hasContextManager) {
    context.setGlobalContextManager(
      new AsyncLocalStorageContextManager().enable()
    );
  }
}

/**
 * Registers Langfuse tracing for every AI SDK call (model calls and tool
 * executions). No-op when the Langfuse keys are not set.
 *
 * Sentry owns the global OpenTelemetry provider, so Langfuse gets an isolated
 * one: AI spans go only to Langfuse and Sentry's sampling does not affect them.
 */
export function registerLangfuse() {
  if (!isLangfuseConfigured() || globalForLangfuse.__langfuseSpanProcessor) {
    return;
  }

  const spanProcessor = new LangfuseSpanProcessor({
    environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV,
  });

  const tracerProvider = new NodeTracerProvider({
    spanProcessors: [spanProcessor],
  });

  ensureContextManager();

  // Not calling tracerProvider.register(): that would replace Sentry's provider.
  setLangfuseTracerProvider(tracerProvider);

  registerTelemetry(
    new LangfuseVercelAiSdkIntegration({
      tracer: tracerProvider.getTracer("ai"),
    })
  );

  globalForLangfuse.__langfuseSpanProcessor = spanProcessor;
}

/** Sends buffered spans to Langfuse. Call via `after()` in serverless routes. */
export async function flushLangfuse() {
  await globalForLangfuse.__langfuseSpanProcessor?.forceFlush();
}
