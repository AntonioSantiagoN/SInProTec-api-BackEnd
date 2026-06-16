import bcrypt from "bcryptjs";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import { UserRole } from "../entities/enums";
import { AppError } from "../errors/AppError";

const repo = () => AppDataSource.getRepository(User);

export interface UpdateUserDto {
  name?: string;
  surname?: string;
  email?: string;
  role?: UserRole;
  password?: string;
}

export const UserService = {
  async findAll() {
    return repo().find({ order: { name: "ASC" } });
  },

  async remove(id: number) {
    const user = await repo().findOneBy({ id });
    if (!user) throw new AppError("Usuário não encontrado.", 404);
    await repo().softRemove(user);
  },

  async update(id: number, dto: UpdateUserDto) {
    const user = await repo().findOneBy({ id });
    if (!user) throw new AppError("Usuário não encontrado.", 404);

    if (dto.email && dto.email !== user.email) {
      const existing = await repo().findOneBy({ email: dto.email });
      if (existing) throw new AppError("E-mail já está em uso.", 409);
    }

    if (dto.name)    user.name    = dto.name;
    if (dto.surname) user.surname = dto.surname;
    if (dto.email)   user.email   = dto.email;
    if (dto.role)    user.role    = dto.role;

    if (dto.password) {
      user.password_hash = await bcrypt.hash(dto.password, 12);
    }

    return repo().save(user);
  },
};
