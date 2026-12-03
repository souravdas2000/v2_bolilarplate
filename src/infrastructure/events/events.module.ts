import { Module, Global } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import { EventBus } from "./event-bus.service";

/**
 * EVENT_BUS is the same EventEmitter2 instance that EventEmitterModule
 * (app.module.ts) creates, so events sent through EventBus.emit() reach the
 * @OnEvent() listeners. A separate `new EventEmitter2()` here would silently
 * drop every event.
 */
@Global()
@Module({
  providers: [{ provide: "EVENT_BUS", useExisting: EventEmitter2 }, EventBus],
  exports: ["EVENT_BUS", EventBus],
})
export class EventsModule {}
