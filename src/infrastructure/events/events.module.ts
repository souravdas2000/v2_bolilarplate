import { Module, Global } from "@nestjs/common";
import { EventEmitter2 } from "eventemitter2";
import { EventBus } from "./event-bus.service";

@Global()
@Module({
  providers: [
    {
      provide: "EVENT_BUS",
      useValue: new EventEmitter2({
        wildcard: true,
        delimiter: ".",
      }),
    },
    EventBus,
  ],
  exports: ["EVENT_BUS", EventBus],
})
export class EventsModule {}
