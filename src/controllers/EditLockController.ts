import { Request, Response, NextFunction } from "express";
import { EditLockService } from "../services/EditLockService";

export const EditLockController = {
  async acquire(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { entity_name, entity_id } = req.body;
      const lock = await EditLockService.acquire(entity_name, entity_id, req.user!.id);
      res.status(201).json(lock);
    } catch (err) {
      next(err);
    }
  },

  async renew(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { entity_name, entity_id } = req.body;
      const lock = await EditLockService.renew(entity_name, entity_id, req.user!.id);
      res.json(lock);
    } catch (err) {
      next(err);
    }
  },

  async release(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { entity_name, entity_id } = req.body;
      await EditLockService.release(entity_name, entity_id, req.user!.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },

  async check(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { entity_name, entity_id } = req.params;
      const status = await EditLockService.check(entity_name, Number(entity_id));
      res.json(status);
    } catch (err) {
      next(err);
    }
  },
};
