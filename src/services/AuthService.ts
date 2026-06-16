import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import { UserLogin } from "../entities/UserLogin";
import { UserRole } from "../entities/enums";
import { AppError } from "../errors/AppError";

const userRepo = () => AppDataSource.getRepository(User);
const loginRepo = () => AppDataSource.getRepository(UserLogin);

export interface RegisterDto {
  name: string;
  surname: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface LoginDto {
  email: string;
  password: string;
}

export const AuthService = {
  async register(dto: RegisterDto) {
    if (!dto.name || !dto.surname || !dto.email || !dto.password) {
      throw new AppError("name, surname, email e password são obrigatórios.", 400);
    }

    const existing = await userRepo().findOneBy({ email: dto.email });
    if (existing) throw new AppError("E-mail já cadastrado.", 409);

    const password_hash = await bcrypt.hash(dto.password, 12);
    const user = userRepo().create({
      name: dto.name,
      surname: dto.surname,
      email: dto.email,
      password_hash,
      role: dto.role ?? UserRole.LEITOR,
    });

    const saved = await userRepo().save(user);
    const { password_hash: _, ...safeUser } = saved;
    return safeUser;
  },

  async login(dto: LoginDto) {
    const user = await userRepo().findOne({
      where: { email: dto.email },
      select: ["id", "name", "email", "role", "password_hash"],
    });

    if (!user) throw new AppError("Credenciais inválidas.", 401);

    const valid = await bcrypt.compare(dto.password, user.password_hash);
    if (!valid) throw new AppError("Credenciais inválidas.", 401);

    const secret = process.env.JWT_SECRET;
    if (!secret) throw new AppError("JWT_SECRET não configurado.", 500);

    const expiresInMinutes = parseInt(process.env.JWT_EXPIRES_IN ?? "45");
    const expiresInSeconds = expiresInMinutes * 60;
    const expiresAt = new Date(Date.now() + expiresInSeconds * 1000);

    const token = jwt.sign(
      { sub: user.id, role: user.role },
      secret,
      { expiresIn: expiresInSeconds }
    );

    await loginRepo().save(
      loginRepo().create({ user_id: user.id, expires_at: expiresAt })
    );

    return {
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    };
  },
};
