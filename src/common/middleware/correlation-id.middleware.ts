import { Injectable, NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { RequestContext } from "../context/request-context";

/**
 * Ensures every request has a correlation ID and opens the RequestContext
 * that services (e.g. ActivityLogService) read for correlation ID, IP and actor.
 */
@Injectable()
export class CorrelationIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction): void {
    const correlationId =
      (req.headers["x-correlation-id"] as string) ?? uuidv4();

    req.headers["x-correlation-id"] = correlationId;
    res.setHeader("x-correlation-id", correlationId);

    RequestContext.run(
      {
        correlationId,
        ip: req.ip,
        userAgent: req.headers["user-agent"],
      },
      () => next(),
    );
  }
}
