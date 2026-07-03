import { Request, Response, NextFunction } from "express";
import { ConitecMonitoringService } from "../services/ConitecMonitoringService";
import { ResponsibleArea } from "../entities/enums";

export const ConitecMonitoringController = {
  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const filters = {
        area_responsavel: req.query.area_responsavel as ResponsibleArea | undefined,
        search: req.query.search as string | undefined,
        page:  req.query.page  ? Number(req.query.page)  : undefined,
        limit: req.query.limit ? Number(req.query.limit) : undefined,
      };
      const result = await ConitecMonitoringService.findAll(filters);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async getOne(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const record = await ConitecMonitoringService.findById(Number(req.params.id));
      res.json(record);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const record = await ConitecMonitoringService.create(req.body, req.user!.id);
      res.status(201).json(record);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const record = await ConitecMonitoringService.update(Number(req.params.id), req.body, req.user!.id);
      res.json(record);
    } catch (err) {
      next(err);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await ConitecMonitoringService.delete(Number(req.params.id), req.user!.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
