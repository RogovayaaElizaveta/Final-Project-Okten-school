import { Request, Response, NextFunction } from 'express';
import { NewsService } from '../services/news.service';

export class NewsController {
  private service = new NewsService();

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      await this.service.create(req.body);
      res.status(201).json({ ok: true });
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
}