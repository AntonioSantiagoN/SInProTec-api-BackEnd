import { Request, Response, NextFunction } from "express";
import { DemandSubjectService } from "../services/DemandSubjectService";

export const DemandSubjectController = {
  async getAll(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const subjects = await DemandSubjectService.findAll();
      res.json(subjects);
    } catch (err) {
      next(err);
    }
  },

  async getOne(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const subject = await DemandSubjectService.findById(Number(req.params.id));
      res.json(subject);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const subject = await DemandSubjectService.create(req.body.name, req.user!.id);
      res.status(201).json(subject);
    } catch (err) {
      next(err);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await DemandSubjectService.delete(Number(req.params.id), req.user!.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
