import { Global, Module } from "@nestjs/common";
import { IncomingMessage, ServerResponse } from "http";
import { hostname } from "os";
import { LoggerModule as PinoLoggerModule, Params } from "nestjs-pino";
import {
  DestinationStream,
  Level,
  LevelWithSilent,
  destination,
  multistream,
  stdTimeFunctions,
} from "pino";
import { v4 as uuidv4 } from "uuid";
import { AppConfigService } from "../../config/config.service";
import {
  CORRELATION_ID_HEADER,
  HTTP_ERROR_MIN,
  LOG_IGNORED_PATH_PREFIXES,
  LOG_REDACT_PATHS,
} from "./logger.constants";

/**
 * Reuses the inbound correlation ID or creates one, and echoes it back on the
 * response so clients and downstream services can trace the request.
 */
function genCorrelationId(req: IncomingMessage, res: ServerResponse): string {
  const existing = req.headers[CORRELATION_ID_HEADER];
  const id = (Array.isArray(existing) ? existing[0] : existing) ?? uuidv4();
  req.headers[CORRELATION_ID_HEADER] = id;
  res.setHeader(CORRELATION_ID_HEADER, id);
  return id;
}

/**
 * Level for the automatic access log. 4xx/5xx are `warn`, never `error`:
 * exception filters already emit the canonical `error` record (with the real
 * stack), so this avoids shipping every failure to CloudWatch twice.
 */
function requestLogLevel(
  _req: IncomingMessage,
  res: ServerResponse,
): LevelWithSilent {
  return res.statusCode >= HTTP_ERROR_MIN ? "warn" : "info";
}

/** Skips automatic request logs for health/readiness probes. */
function isIgnoredRequest(req: IncomingMessage): boolean {
  const url = req.url ?? "";
  return LOG_IGNORED_PATH_PREFIXES.some((prefix) => url.startsWith(prefix));
}

/**
 * When LOG_FILE is set, every line goes to stdout AND to that file. Fluent Bit
 * tails the file (the app runs on the host, not in a container). Sync writes
 * so a `fatal` logged right before process.exit() is never lost.
 */
function buildFileStream(file: string, level: Level): DestinationStream {
  return multistream([
    { level, stream: destination(1) },
    { level, stream: destination({ dest: file, mkdir: true, sync: true }) },
  ]);
}

/**
 * Builds pino options. Every line is a single JSON object with a stable base
 * schema — the contract Fluent Bit relies on (`level` is a string label so it
 * can route `error`/`fatal` to CloudWatch). Pretty output only in development
 * without LOG_FILE.
 */
function buildLoggerParams(config: AppConfigService): Params {
  const level = config.get<Level>("log.level");
  const logFile = config.get<string>("log.file");
  const usePretty = config.isDevelopment && !logFile;

  const options = {
    level,
    base: {
      service: config.get<string>("app.name"),
      env: config.get<string>("app.env"),
      version: config.get<string>("app.version"),
      host: hostname(),
    },
    messageKey: "message",
    timestamp: stdTimeFunctions.isoTime,
    formatters: { level: (label: string) => ({ level: label }) },
    redact: { paths: LOG_REDACT_PATHS, censor: "[REDACTED]" },
    genReqId: genCorrelationId,
    customAttributeKeys: { reqId: "correlationId" },
    quietReqLogger: true,
    customLogLevel: requestLogLevel,
    autoLogging: { ignore: isIgnoredRequest },
    transport: usePretty
      ? {
          target: "pino-pretty",
          options: { colorize: true, messageKey: "message" },
        }
      : undefined,
  };

  return {
    pinoHttp: logFile ? [options, buildFileStream(logFile, level)] : options,
  };
}

@Global()
@Module({
  imports: [
    PinoLoggerModule.forRootAsync({
      useFactory: buildLoggerParams,
      inject: [AppConfigService],
    }),
  ],
})
export class LoggerModule {}
