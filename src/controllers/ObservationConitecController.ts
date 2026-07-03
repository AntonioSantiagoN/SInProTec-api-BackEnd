import { Request, Response, NextFunction } from "express";
import { ObservationConitecService } from "../services/ObservationConitecService";

export const ObservationConitecController = {
  async getByMonitoring(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const observations = await ObservationConitecService.findByMonitoring(
        Number(req.params.monitoringId)
      );
      res.json(observations);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const observation = await ObservationConitecService.create(
        Number(req.params.monitoringId),
        req.user!.id,
        req.body
      );
      res.status(201).json(observation);
    } catch (err) {
      next(err);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await ObservationConitecService.delete(Number(req.params.id), req.user!.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
