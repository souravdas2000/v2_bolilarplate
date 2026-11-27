import { Module, Global } from "@nestjs/common";
import { NotificationProcessor } from "../queue/workers/notification.processor";

@Global()
@Module({
  providers: [NotificationProcessor],
  exports: [],
})
export class NotificationsModule {}
