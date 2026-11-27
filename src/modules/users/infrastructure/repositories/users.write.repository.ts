import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../infrastructure/database/prisma.service";
import { IUserRepository } from "../../domain/ports/user.repository.port";
import { UserEntity } from "../../domain/entities/user.entity";

@Injectable()
export class UsersWriteRepository implements Partial<IUserRepository> {
  constructor(private readonly prisma: PrismaService) {}

  async save(user: Partial<UserEntity>): Promise<UserEntity> {
    const saved = await this.prisma.user.create({
      data: {
        email: user.email!,
        passwordHash: user.passwordHash!,
        name: user.name,
      },
    });
    return this._mapToEntity(saved);
  }

  async update(id: string, data: Partial<UserEntity>): Promise<UserEntity> {
    const updated = await this.prisma.user.update({
      where: { id },
      data: {
        email: data.email,
        name: data.name,
        passwordHash: data.passwordHash,
        isActive: data.isActive,
        avatar: data.avatar,
        role: data.role as any,
      },
    });
    return this._mapToEntity(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.user.delete({ where: { id } });
  }

  private _mapToEntity(user: any): UserEntity {
    return new UserEntity({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      passwordHash: user.passwordHash,
      isActive: user.isActive,
      avatar: user.avatar,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }
}
