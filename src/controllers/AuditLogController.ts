import { Request, Response, NextFunction } from "express";
import { AuditLogService } from "../services/AuditLogService";

export const AuditLogController = {
  async getByEntity(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { entity_name, entity_id } = req.query;
      const logs = await AuditLogService.findByEntity(
        entity_name as string,
        Number(entity_id)
      );
      res.json(logs);
    } catch (err) {
      next(err);
    }
  },
};
