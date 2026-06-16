import { Request, Response, NextFunction } from "express";
import { UserService } from "../services/UserService";

export const UserController = {
  async getAll(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const users = await UserService.findAll();
      res.json(users);
    } catch (err) {
      next(err);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await UserService.remove(Number(req.params.id));
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = await UserService.update(Number(req.params.id), req.body);
      res.json(user);
    } catch (err) {
      next(err);
    }
  },
};
