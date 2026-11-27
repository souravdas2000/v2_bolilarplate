import { Module } from "@nestjs/common";
import { UsersController } from "./presentation/controllers/users.controller";
import { UsersService } from "./application/services/users.service";
import { UsersWriteRepository } from "./infrastructure/repositories/users.write.repository";
import { UsersReadRepository } from "./infrastructure/repositories/users.read.repository";
import { WelcomeEmailListener } from "./application/listeners/send-welcome-email.listener";
import { EmailModule } from "../../infrastructure/email/email.module";

@Module({
  imports: [EmailModule],
  controllers: [UsersController],
  providers: [
    UsersService,
    UsersWriteRepository,
    UsersReadRepository,
    WelcomeEmailListener,
  ],
  exports: [UsersService, UsersReadRepository, UsersWriteRepository],
})
export class UsersModule {}
