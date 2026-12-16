import { requestId } from "hono/request-id";
import { notFound, serveEmojiFavicon } from "stoker/middlewares";
import type { AppBindings } from "./types";
import { Hono } from "hono";
import { logger } from "./logger";
import { cors } from "hono/cors";
import type { Context, ErrorHandler } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import { INTERNAL_SERVER_ERROR, OK } from "../constants/http-status-codes";
import * as Sentry from "@sentry/node";
import { allowedOrigins } from "@repo/auth";
import { env } from "../env";

const isProduction = env.NODE_ENV === "production";

const onError: ErrorHandler = (err, c: Context<AppBindings>) => {
  const currentStatus =
    "status" in err ? err.status : c.newResponse(null).status;
  const statusCode =
    currentStatus !== OK
      ? (currentStatus as ContentfulStatusCode)
      : INTERNAL_SERVER_ERROR;
  if (isProduction) {
    Sentry.captureException(err);
  }

  return c.json(
    {
      message: err.message,

      stack: isProduction ? undefined : err.stack,
    },
    statusCode
  );
};

export function createRouter() {
  return new Hono<AppBindings>({
    strict: false,
  });
}

export default function createApp() {
  const app = createRouter();
  app
    .use(requestId())
    .use(serveEmojiFavicon("📝"));

  if (env.HTTP_LOGS || isProduction) {
    app.use(logger());
  }

  app
    .use(
      "/*",
      cors({
        origin: allowedOrigins,
        allowMethods: ["GET", "POST", "OPTIONS"],
        allowHeaders: ["Content-Type", "Authorization"],
        credentials: true,
      })
    );

  app.notFound(notFound);
  app.onError(onError);
  return app;
}
