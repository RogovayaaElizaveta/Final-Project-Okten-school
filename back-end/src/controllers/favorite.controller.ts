import { Request, Response, NextFunction } from 'express';
import { FavoriteService } from '../services/favorite.service';

export class FavoriteController {
  private service = new FavoriteService();

  async add(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      const result = await this.service.add(
        user.sub,
        Number(req.body.establishmentId)
      );

      res.json(result);
    } catch (e) {
      next(e);
    }
  }

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      const result = await this.service.remove(
        user.sub,
        Number(req.body.establishmentId)
      );

      res.json(result);
    } catch (e) {
      next(e);
    }
  }

  async getMy(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      const data = await this.service.getUserFavorites(user.sub);
      res.json(data);
    } catch (e) {
      next(e);
    }
  }
}