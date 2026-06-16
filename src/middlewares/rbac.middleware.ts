import { Request, Response, NextFunction } from "express";
import { UserRole } from "../entities/enums";

export function authorize(...roles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ message: "Não autenticado." });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({ message: "Acesso negado. Permissão insuficiente." });
      return;
    }

    next();
  };
}
