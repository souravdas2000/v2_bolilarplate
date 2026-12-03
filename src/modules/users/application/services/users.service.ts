import { Injectable, Logger } from "@nestjs/common";
import { UsersReadRepository } from "../../infrastructure/repositories/users.read.repository";
import { UsersWriteRepository } from "../../infrastructure/repositories/users.write.repository";
import { EventBus } from "../../../../infrastructure/events/event-bus.service";
import { UserCreatedEvent } from "../../../../infrastructure/events/domain-events/user-created.event";
import { EVENT_NAMES } from "../../../../common/constants/event-names";
import { CreateUserDto } from "../dto/create-user.dto";
import { hashPassword } from "../../../../common/utils/crypto.util";
import { UserEntity } from "../../domain/entities/user.entity";
import { IUserService } from "../../domain/ports/user.service.port";
import { UpdateUserDto } from "../dto/update-user.dto";
import { AppException } from "../../../../common/exceptions/app.exception";
import { AppError } from "../../../../common/constants/error-codes";
import { ActivityLogService } from "../../../../infrastructure/activity-log/activity-log.service";
import {
  ACTIVITY_ACTIONS,
  ACTIVITY_RESOURCES,
} from "../../../../infrastructure/activity-log/activity-log.constants";

@Injectable()
export class UsersService implements IUserService {
  private readonly logger = new Logger(UsersService.name);

  constructor(
    private readonly readRepo: UsersReadRepository,
    private readonly writeRepo: UsersWriteRepository,
    private readonly events: EventBus,
    private readonly activityLog: ActivityLogService,
  ) {}

  async findByEmail(email: string): Promise<UserEntity | null> {
    return this.readRepo.findByEmail(email);
  }

  async findById(id: string): Promise<UserEntity> {
    const user = await this.readRepo.findById(id);
    if (!user) throw new AppException(AppError.USER_NOT_FOUND);
    return user;
  }

  async create(dto: CreateUserDto): Promise<UserEntity> {
    const existing = await this.readRepo.findByEmail(dto.email);
    if (existing) {
      // Expected business case → warn (stays out of CloudWatch). No email: it is PII.
      this.logger.warn(
        { existingUserId: existing.id },
        "Signup with existing email",
      );
      throw new AppException(AppError.USER_ALREADY_EXISTS);
    }

    const passwordHash = await hashPassword(dto.password);
    const user = await this.writeRepo.save({
      email: dto.email,
      passwordHash,
      name: dto.name,
    });
    this.logger.log({ userId: user.id }, "User created");
    this.activityLog.record({
      action: ACTIVITY_ACTIONS.USER_CREATED,
      resource: { type: ACTIVITY_RESOURCES.USER, id: user.id },
    });

    // Decouple logic: emit domain event. Only users service emits domain events.
    this.events.emit(
      EVENT_NAMES.USER_CREATED,
      new UserCreatedEvent({
        userId: user.id,
        email: user.email,
        name: user.name ?? undefined,
      }),
    );

    return user;
  }

  async update(id: string, dto: UpdateUserDto): Promise<UserEntity> {
    await this.findById(id); // throws USER_NOT_FOUND if missing
    const user = await this.writeRepo.update(id, dto);
    this.activityLog.record({
      action: ACTIVITY_ACTIONS.USER_UPDATED,
      resource: { type: ACTIVITY_RESOURCES.USER, id },
      // Field names only: the values may be PII.
      metadata: { fields: Object.keys(dto) },
    });
    return user;
  }

  async delete(id: string): Promise<void> {
    await this.findById(id); // throws USER_NOT_FOUND if missing
    await this.writeRepo.delete(id);
    this.logger.log({ userId: id }, "User deleted");
    this.activityLog.record({
      action: ACTIVITY_ACTIONS.USER_DELETED,
      resource: { type: ACTIVITY_RESOURCES.USER, id },
    });
  }
}
