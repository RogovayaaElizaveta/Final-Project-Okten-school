import { Request, Response, NextFunction } from 'express';
import { ComplaintsService } from '../services/complaints.service';

export class ComplaintsController {
  private service = new ComplaintsService();


  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      const result = await this.service.create(user.sub, req.body);

      res.status(201).json(result);
    } catch (e) {
      next(e);
    }
  }


  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await this.service.getAll();
      res.json(data);
    } catch (e) {
      next(e);
    }
  }
}