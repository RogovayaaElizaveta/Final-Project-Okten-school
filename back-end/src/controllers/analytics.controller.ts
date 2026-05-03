import { Request, Response, NextFunction } from 'express';
import { AnalyticsService } from '../services/analytics.service';

export class AnalyticsController {
  private service = new AnalyticsService();


  async addView(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      const result = await this.service.addView(
        Number(req.params.establishmentId),
        user?.sub || null
      );

      res.json(result);
    } catch (e) {
      next(e);
    }
  }


  async getStats(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await this.service.getStats(
        Number(req.params.establishmentId)
      );

      res.json(data);
    } catch (e) {
      next(e);
    }
  }


  async getViewsByDate(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await this.service.getViewsByDate(
        Number(req.params.establishmentId)
      );

      res.json(data);
    } catch (e) {
      next(e);
    }
  }


  async getGlobalStats(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await this.service.getGlobalStats();
      res.json(data);
    } catch (e) {
      next(e);
    }
  }
}