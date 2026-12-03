import { NestFactory, Reflector } from "@nestjs/core";
import { ValidationPipe, VersioningType } from "@nestjs/common";
import { Logger } from "nestjs-pino";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { AppModule } from "./app.module";
import { AppConfigService } from "./config/config.service";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";
import { PrismaExceptionFilter } from "./common/filters/prisma-exception.filter";
import { AllExceptionsFilter } from "./common/filters/all-exceptions.filter";
import { JwtAuthGuard } from "./common/guards/jwt-auth.guard";
import { ResponseTransformInterceptor } from "./common/interceptors/response-transform.interceptor";
import { TimeoutInterceptor } from "./common/interceptors/timeout.interceptor";
import { RequestContextInterceptor } from "./common/interceptors/request-context.interceptor";

/**
 * Logs process-level failures as structured `fatal` entries so they reach
 * CloudWatch through Fluent Bit, then exits so the orchestrator restarts us.
 */
function registerProcessErrorHandlers(logger: Logger): void {
  process.on("unhandledRejection", (reason: unknown) => {
    logger.fatal({ err: reason }, "Unhandled promise rejection", "Process");
    process.exit(1);
  });
  process.on("uncaughtException", (err: Error) => {
    logger.fatal({ err }, "Uncaught exception", "Process");
    process.exit(1);
  });
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  const logger = app.get(Logger);
  app.useLogger(logger);
  app.flushLogs();
  registerProcessErrorHandlers(logger);
  app.enableShutdownHooks();

  const config = app.get(AppConfigService);
  const reflector = app.get(Reflector);

  // Security & Global Pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Global Filters
  app.useGlobalFilters(
    new AllExceptionsFilter(),
    new PrismaExceptionFilter(),
    new HttpExceptionFilter(),
  );

  // Global Guards
  app.useGlobalGuards(new JwtAuthGuard(reflector));

  // Global Interceptors
  app.useGlobalInterceptors(
    new RequestContextInterceptor(), // first: sets the actor for activity logs
    new ResponseTransformInterceptor(),
    new TimeoutInterceptor(),
  );

  // API Versioning
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: "1",
  });

  // CORS
  app.enableCors();

  // Swagger Documentation
  if (!config.isProduction) {
    const swaggerConfig = new DocumentBuilder()
      .setTitle("NestJS Production API")
      .setDescription(
        "API documentation for the production-ready NestJS template",
      )
      .setVersion("1.0")
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup("docs", app, document);
  }

  const port = config.port;
  await app.listen(port);
  logger.log(
    `Application is running on: http://localhost:${port}/v1`,
    "Bootstrap",
  );
  if (!config.isProduction) {
    logger.log(
      `Swagger documentation is available at: http://localhost:${port}/docs`,
      "Bootstrap",
    );
  }
}

void bootstrap();
