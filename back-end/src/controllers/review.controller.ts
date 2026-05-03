import { Request, Response, NextFunction } from 'express';
import { ReviewService } from '../services/review.service';

export class ReviewController {
  private service = new ReviewService();

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      await this.service.create(
        user,
        Number(req.params.establishmentId),
        req.body
      );

      res.status(201).json({ ok: true });
    } catch (e) {
      next(e);
    }
  }

  async getByEstablishment(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await this.service.getByEstablishment(
        Number(req.params.establishmentId)
      );

      res.json(data);
    } catch (e) {
      next(e);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      await this.service.delete(
        user,
        Number(req.params.id)
      );

      res.json({ ok: true });
    } catch (e) {
      next(e);
    }
  }
}