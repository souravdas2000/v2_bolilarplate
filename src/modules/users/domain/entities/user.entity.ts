export class UserEntity {
  public readonly id!: string;
  public readonly email!: string;
  public readonly name?: string | null;
  public readonly role!: string;
  public readonly passwordHash!: string;
  public readonly avatar?: string | null;
  public readonly isActive!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  constructor(partial: Partial<UserEntity>) {
    Object.assign(this, partial);
  }

  /**
   * Domain logic lived here. Example: canChangeEmail() check.
   * Follows Rule 2: domain entity != prisma type.
   */
  canChangeEmail(): boolean {
    return this.isActive;
  }

  isAdmin(): boolean {
    return this.role === "ADMIN";
  }
}
