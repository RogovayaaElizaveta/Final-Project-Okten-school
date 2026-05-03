import { Request, Response, NextFunction } from 'express';
import { EstablishmentService } from '../services/establishment.service';

export class EstablishmentController {
  private service = new EstablishmentService();

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;
      const result = await this.service.create(user, req.body);
      res.status(201).json(result);
    } catch (e) {
      next(e);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {

      const data = await this.service.getAll(req.query);
      res.json(data);
    } catch (e) {
      next(e);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await this.service.getById(Number(req.params.id));
      res.json(data);
    } catch (e) {
      next(e);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      await this.service.update(
        user,
        Number(req.params.id),
        req.body
      );

      res.json({ ok: true });
    } catch (e) {
      next(e);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      await this.service.delete(user, Number(req.params.id));
      res.json({ ok: true });
    } catch (e) {
      next(e);
    }
  }

  async moderate(req: Request, res: Response, next: NextFunction) {
    try {
      await this.service.moderate(
        Number(req.params.id),
        req.body.status
      );

      res.json({ ok: true });
    } catch (e) {
      next(e);
    }
  }

  // 🔥 NEW (ТЗ: nearby / distance)
  async getNearby(req: Request, res: Response, next: NextFunction) {
    try {
      const { lat, lng } = req.query;

      const data = await this.service.getNearby(
        Number(lat),
        Number(lng)
      );

      res.json(data);
    } catch (e) {
      next(e);
    }
  }
}