import { Global, Module } from "@nestjs/common";
import { LoggerModule as PinoLoggerModule } from "nestjs-pino";
import { AppConfigService } from "../../config/config.service";

@Global()
@Module({
  imports: [
    PinoLoggerModule.forRootAsync({
      useFactory: (config: AppConfigService) => ({
        pinoHttp: {
          level: config.get<string>("log.level"),
          transport: config.isProduction
            ? undefined
            : { target: "pino-pretty", options: { colorize: true } },
          redact: ["req.headers.authorization", "req.headers.cookie"],
        },
      }),
      inject: [AppConfigService],
    }),
  ],
})
export class LoggerModule {}
