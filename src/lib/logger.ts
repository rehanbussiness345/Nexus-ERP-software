// Production-grade logging utility

type LogLevel = "debug" | "info" | "warn" | "error";

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  context?: Record<string, unknown>;
  stack?: string;
}

const LOG_LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

const currentLevel = (process.env.LOG_LEVEL as LogLevel) || (process.env.NODE_ENV === "production" ? "info" : "debug");

function shouldLog(level: LogLevel): boolean {
  return LOG_LEVELS[level] >= LOG_LEVELS[currentLevel];
}

function formatLog(entry: LogEntry): string {
  const contextStr = entry.context ? ` ${JSON.stringify(entry.context)}` : "";
  const stackStr = entry.stack ? `\n${entry.stack}` : "";
  return `[${entry.timestamp}] [${entry.level.toUpperCase()}] ${entry.message}${contextStr}${stackStr}`;
}

function createLogEntry(level: LogLevel, message: string, context?: Record<string, unknown>, error?: Error): LogEntry {
  return {
    timestamp: new Date().toISOString(),
    level,
    message,
    context,
    stack: error?.stack,
  };
}

export const logger = {
  debug(message: string, context?: Record<string, unknown>) {
    if (shouldLog("debug")) {
      const entry = createLogEntry("debug", message, context);
      console.debug(formatLog(entry));
    }
  },

  info(message: string, context?: Record<string, unknown>) {
    if (shouldLog("info")) {
      const entry = createLogEntry("info", message, context);
      console.info(formatLog(entry));
    }
  },

  warn(message: string, context?: Record<string, unknown>) {
    if (shouldLog("warn")) {
      const entry = createLogEntry("warn", message, context);
      console.warn(formatLog(entry));
    }
  },

  error(message: string, error?: Error, context?: Record<string, unknown>) {
    if (shouldLog("error")) {
      const entry = createLogEntry("error", message, context, error);
      console.error(formatLog(entry));
    }
  },

  // Audit log for security-sensitive operations
  audit(action: string, userId: string, details: Record<string, unknown>) {
    const entry = createLogEntry("info", `AUDIT: ${action}`, { userId, ...details });
    console.info(formatLog(entry));
  },

  // Performance logging
  perf(operation: string, durationMs: number, context?: Record<string, unknown>) {
    const entry = createLogEntry("info", `PERF: ${operation} completed in ${durationMs}ms`, context);
    console.info(formatLog(entry));
  },
};

export default logger;
