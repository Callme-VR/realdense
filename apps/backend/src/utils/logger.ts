export type LogLevel = "info" | "warn" | "error";

export interface SerializedError {
  name: string;
  message: string;
  stack?: string;
  code?: string;
  cause?: string;
}

function getISTTimeString(date: Date = new Date()): string {
  const ist = new Date(date.getTime() + 330 * 60 * 1000);
  const dd = String(ist.getUTCDate()).padStart(2, "0");
  const mm = String(ist.getUTCMonth() + 1).padStart(2, "0");
  const yyyy = ist.getUTCFullYear();
  const hh = String(ist.getUTCHours()).padStart(2, "0");
  const min = String(ist.getUTCMinutes()).padStart(2, "0");
  const ss = String(ist.getUTCSeconds()).padStart(2, "0");
  return `${dd}/${mm}/${yyyy}, ${hh}:${min}:${ss} IST`;
}

/**
 * Normalizes any thrown value (Error, string, unknown object) into a safe
 * structured payload so logs always include message and stack traces.
 */
export function serializeError(err: unknown): SerializedError {
  if (err instanceof Error) {
    const errWithExtras = err as Error & { code?: unknown; cause?: unknown };
    return {
      name: err.name || "Error",
      message: err.message,
      ...(err.stack ? { stack: err.stack } : {}),
      ...(errWithExtras.code !== undefined
        ? { code: String(errWithExtras.code) }
        : {}),
      ...(errWithExtras.cause !== undefined
        ? {
            cause:
              errWithExtras.cause instanceof Error
                ? errWithExtras.cause.message
                : String(errWithExtras.cause),
          }
        : {}),
    };
  }

  let fallbackMessage: string;
  if (typeof err === "string") {
    fallbackMessage = err;
  } else {
    try {
      fallbackMessage = JSON.stringify(err) ?? String(err);
    } catch {
      fallbackMessage = String(err);
    }
  }

  return {
    name: "NonErrorThrown",
    message: fallbackMessage,
  };
}

function writeLog(
  level: LogLevel,
  message: string,
  meta?: Record<string, unknown>
): void {
  const entry = {
    timestamp: getISTTimeString(),
    level,
    message,
    ...(meta ? meta : {}),
  };

  const line = JSON.stringify(entry);
  if (level === "error") {
    console.error(line);
  } else if (level === "warn") {
    console.warn(line);
  } else {
    console.log(line);
  }
}

export const logger = {
  info: (message: string, meta?: Record<string, unknown>) =>
    writeLog("info", message, meta),
  warn: (message: string, meta?: Record<string, unknown>) =>
    writeLog("warn", message, meta),
  error: (message: string, err?: unknown, meta?: Record<string, unknown>) =>
    writeLog("error", message, {
      ...(meta ?? {}),
      ...(err !== undefined ? { error: serializeError(err) } : {}),
    }),
};
