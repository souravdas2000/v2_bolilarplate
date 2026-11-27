import { Injectable, Inject } from "@nestjs/common";
import { EventEmitter2 } from "eventemitter2";
import { BaseEvent } from "./base.event";

@Injectable()
export class EventBus {
  constructor(@Inject("EVENT_BUS") private readonly emitter: EventEmitter2) {}

  /**
   * Emits a domain event.
   */
  emit(event: string, payload: BaseEvent): void {
    this.emitter.emit(event, payload);
  }

  /**
   * Subscribes to a domain event.
   */
  on(event: string, handler: (payload: any) => void): void {
    this.emitter.on(event, handler);
  }
}
