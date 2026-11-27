import { Module } from "@nestjs/common";
import { EmailService } from "./email.service";
import { EmailSender } from "./email.sender";
import { QueueModule } from "../queue/queue.module";
import { EmailProcessor } from "../queue/workers/email.processor";

@Module({
  imports: [QueueModule],
  providers: [EmailService, EmailSender, EmailProcessor],
  exports: [EmailService],
})
export class EmailModule {}
