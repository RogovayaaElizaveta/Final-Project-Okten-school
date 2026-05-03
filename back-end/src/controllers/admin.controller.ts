import { Request, Response, NextFunction } from 'express';
import { AdminService } from '../services/admin.service';

export class AdminController {
  private service = new AdminService();

  async getPending(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await this.service.getPendingEstablishments();
      res.json(data);
    } catch (e) {
      next(e);
    }
  }

  async approve(req: Request, res: Response, next: NextFunction) {
    try {
      const admin = req.user as any;

      const data = await this.service.approveEstablishment(
        Number(req.params.id),
        admin.sub
      );

      res.json(data);
    } catch (e) {
      next(e);
    }
  }

  async reject(req: Request, res: Response, next: NextFunction) {
    try {
      const admin = req.user as any;

      const data = await this.service.rejectEstablishment(
        Number(req.params.id),
        admin.sub
      );

      res.json(data);
    } catch (e) {
      next(e);
    }
  }

  async createOwner(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.service.createOwner(req.body);
      res.status(201).json(result);
    } catch (e) {
      next(e);
    }
  }

  async banUser(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await this.service.banUser(Number(req.params.id));
      res.json(data);
    } catch (e) {
      next(e);
    }
  }

  async unbanUser(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await this.service.unbanUser(Number(req.params.id));
      res.json(data);
    } catch (e) {
      next(e);
    }
  }

  async getStats(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await this.service.getStats();
      res.json(data);
    } catch (e) {
      next(e);
    }
  }
}