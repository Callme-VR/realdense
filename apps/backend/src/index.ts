import "dotenv/config";
import crypto from "node:crypto";
import express, { type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import leadsRouter from "./routes/leads.js";
import {
  getMissingGoogleSheetsEnvVars,
  isGoogleSheetsConfigured,
} from "./services/googleSheets.js";
import { logger } from "./utils/logger.js";

const app = express();

const allowedOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors(
    allowedOrigins.length > 0
      ? {
          origin: ["http://localhost:3000", ...allowedOrigins],
          credentials: true,
        }
      : undefined
  )
);

// Request ID & structured HTTP access/error logging
app.use((req, res, next) => {
  const headerReqId =
    req.headers["x-vercel-id"] || req.headers["x-request-id"];
  const requestId =
    typeof headerReqId === "string" && headerReqId.trim()
      ? headerReqId.trim()
      : crypto.randomUUID().slice(0, 8);

  res.locals.requestId = requestId;
  res.setHeader("X-Request-Id", requestId);

  const startedAt = Date.now();
  res.on("finish", () => {
    const durationMs = Date.now() - startedAt;
    const meta = {
      requestId,
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      durationMs,
    };

    if (res.statusCode >= 500) {
      logger.error("HTTP request failed with server error", undefined, meta);
    } else if (res.statusCode >= 400) {
      logger.warn("HTTP request returned client error", meta);
    } else {
      logger.info("HTTP request completed", meta);
    }
  });

  next();
});

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Realdense backend is running" });
});

app.get("/health", (_req, res) => {
  const configured = isGoogleSheetsConfigured();
  const missingEnvVars = getMissingGoogleSheetsEnvVars();
  const status = configured ? 200 : 503;

  if (!configured) {
    logger.warn("Health check failed: Google Sheets env vars missing", {
      requestId: res.locals.requestId,
      missingEnvVars,
    });
  }

  res.status(status).json({
    status: configured ? "ok" : "error",
    backend: "running",
    storage: "google_sheets",
    googleSheets: configured ? "configured" : "not_configured",
    ...(missingEnvVars.length > 0 ? { missingEnvVars } : {}),
  });
});

app.use("/api/leads", leadsRouter);

// 404 handler for unknown endpoints
app.use((req, res) => {
  const requestId = String(res.locals.requestId ?? "unknown");
  logger.warn("Route not found", {
    requestId,
    method: req.method,
    path: req.originalUrl,
  });
  res.status(404).json({
    success: false,
    requestId,
    error: "Route not found",
    path: req.originalUrl,
  });
});

// Global error-catching middleware (handles malformed JSON & unexpected throws)
app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
  const requestId = String(res.locals.requestId ?? "unknown");
  const isJsonParseError =
    err instanceof SyntaxError &&
    typeof (err as { status?: unknown }).status === "number" &&
    (err as { status?: number }).status === 400;

  if (isJsonParseError) {
    logger.warn("Malformed JSON request body", {
      requestId,
      method: req.method,
      path: req.originalUrl,
      details: err.message,
    });
    return res.status(400).json({
      success: false,
      requestId,
      error: "Invalid JSON payload",
    });
  }

  logger.error("Unhandled Express error", err, {
    requestId,
    method: req.method,
    path: req.originalUrl,
  });

  if (res.headersSent) {
    return;
  }

  return res.status(500).json({
    success: false,
    requestId,
    error: "Internal server error",
  });
});

const globalForProcessHooks = globalThis as unknown as {
  __realdenseProcessHooksRegistered?: boolean;
};

if (!globalForProcessHooks.__realdenseProcessHooksRegistered) {
  globalForProcessHooks.__realdenseProcessHooksRegistered = true;

  process.on("unhandledRejection", (reason) => {
    logger.error("Unhandled Promise rejection in backend process", reason);
  });

  process.on("uncaughtException", (err) => {
    logger.error("Uncaught exception in backend process", err);
  });
}

const PORT = Number(process.env.PORT) || 3001;

function start() {
  if (isGoogleSheetsConfigured()) {
    logger.info("Google Sheets integration configured");
  } else {
    logger.warn("Google Sheets env vars are missing", {
      missingEnvVars: getMissingGoogleSheetsEnvVars(),
    });
  }

  app.listen(PORT, () => {
    logger.info(`Backend running on http://localhost:${PORT}`);
  });
}

if (!process.env.VERCEL && process.env.NODE_ENV !== "test") {
  start();
}

export default app;
