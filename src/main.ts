import { NestFactory, Reflector } from "@nestjs/core";
import { ValidationPipe, VersioningType, Logger } from "@nestjs/common";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { AppModule } from "./app.module";
import { AppConfigService } from "./config/config.service";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";
import { PrismaExceptionFilter } from "./common/filters/prisma-exception.filter";
import { AllExceptionsFilter } from "./common/filters/all-exceptions.filter";
import { JwtAuthGuard } from "./common/guards/jwt-auth.guard";
import { ResponseTransformInterceptor } from "./common/interceptors/response-transform.interceptor";
import { LoggingInterceptor } from "./common/interceptors/logging.interceptor";
import { TimeoutInterceptor } from "./common/interceptors/timeout.interceptor";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  const config = app.get(AppConfigService);
  const reflector = app.get(Reflector);
  const logger = new Logger("Bootstrap");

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
    new LoggingInterceptor(),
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
  logger.log(`🚀 Application is running on: http://localhost:${port}/v1`);
  if (!config.isProduction) {
    logger.log(
      `📖 Swagger documentation is available at: http://localhost:${port}/docs`,
    );
  }
}

void bootstrap();
