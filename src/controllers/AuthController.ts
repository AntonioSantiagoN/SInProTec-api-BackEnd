import { Request, Response, NextFunction } from "express";
import { AuthService } from "../services/AuthService";
import { UserRole } from "../entities/enums";

export const AuthController = {
  async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { name, surname, email, password, role } = req.body as {
        name: string;
        surname: string;
        email: string;
        password: string;
        role?: UserRole;
      };
      const user = await AuthService.register({ name, surname, email, password, role });
      res.status(201).json({ id: user.id, name: user.name, surname: user.surname, email: user.email, role: user.role });
    } catch (err) {
      next(err);
    }
  },

  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body as { email: string; password: string };
      const result = await AuthService.login({ email, password });
      res.json(result);
    } catch (err) {
      next(err);
    }
  },
};
