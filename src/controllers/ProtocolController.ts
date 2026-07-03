import { Request, Response, NextFunction } from "express";
import { ProtocolService } from "../services/ProtocolService";
import { ProtocolStatus } from "../entities/enums";

export const ProtocolController = {
  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const filters = {
        status: req.query.status as ProtocolStatus | undefined,
        search: req.query.search as string | undefined,
        page:  req.query.page  ? Number(req.query.page)  : undefined,
        limit: req.query.limit ? Number(req.query.limit) : undefined,
      };
      const protocols = await ProtocolService.findAll(filters);
      res.json(protocols);
    } catch (err) {
      next(err);
    }
  },

  async getOne(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const protocol = await ProtocolService.findById(Number(req.params.id));
      res.json(protocol);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const protocol = await ProtocolService.create(req.body, req.user!.id);
      res.status(201).json(protocol);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const protocol = await ProtocolService.update(Number(req.params.id), req.body, req.user!.id);
      res.json(protocol);
    } catch (err) {
      next(err);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await ProtocolService.delete(Number(req.params.id), req.user!.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
