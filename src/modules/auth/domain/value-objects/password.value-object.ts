import {
  compareHash,
  hashPassword,
} from "../../../../common/utils/crypto.util";

export class Password {
  private constructor(private readonly value: string) {}

  static async create(plainText: string): Promise<Password> {
    const hashed = await hashPassword(plainText);
    return new Password(hashed);
  }

  static fromHash(hash: string): Password {
    return new Password(hash);
  }

  async compare(plainText: string): Promise<boolean> {
    return compareHash(plainText, this.value);
  }

  getValue(): string {
    return this.value;
  }
}
