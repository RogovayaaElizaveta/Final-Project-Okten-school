import { Request, Response, NextFunction } from 'express';
import { PyachokService } from '../services/pyachok.service';

export class PyachokController {
  private service = new PyachokService();

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      const data = await this.service.create(user, req.body);
      res.status(201).json(data);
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

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      await this.service.delete(user, Number(req.params.id));
      res.json({ ok: true });
    } catch (e) {
      next(e);
    }
  }


  async findMatches(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await this.service.findMatches(Number(req.params.id));
      res.json(data);
    } catch (e) {
      next(e);
    }
  }
}