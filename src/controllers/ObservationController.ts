import { Request, Response, NextFunction } from "express";
import { ObservationService } from "../services/ObservationService";

export const ObservationController = {
  async getByProtocol(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const observations = await ObservationService.findByProtocol(
        Number(req.params.protocolId)
      );
      res.json(observations);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const observation = await ObservationService.create(
        Number(req.params.protocolId),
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
      await ObservationService.delete(Number(req.params.id), req.user!.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
