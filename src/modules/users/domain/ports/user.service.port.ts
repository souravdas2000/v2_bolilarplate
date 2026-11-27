import { CreateUserDto } from "../../application/dto/create-user.dto";
import { UpdateUserDto } from "../../application/dto/update-user.dto";
import { UserEntity } from "../entities/user.entity";

export interface IUserService {
  findByEmail(email: string): Promise<UserEntity | null>;
  findById(id: string): Promise<UserEntity>;
  create(dto: CreateUserDto): Promise<UserEntity>;
  update(id: string, dto: UpdateUserDto): Promise<UserEntity>;
  delete(id: string): Promise<void>;
}
