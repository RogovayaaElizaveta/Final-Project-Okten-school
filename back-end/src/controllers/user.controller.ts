import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/user.service';

export class UserController {
  private service = new UserService();

  async getProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;
      const result = await this.service.getProfile(user.sub);
      res.json(result);
    } catch (e) {
      next(e);
    }
  }

  async updateProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      await this.service.updateProfile(user.sub, req.body);
      res.json({ ok: true });
    } catch (e) {
      next(e);
    }
  }


  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await this.service.getAll();
      res.json(users);
    } catch (e) {
      next(e);
    }
  }

  async banUser(req: Request, res: Response, next: NextFunction) {
    try {
      await this.service.banUser(Number(req.params.id));
      res.json({ ok: true });
    } catch (e) {
      next(e);
    }
  }

  async unbanUser(req: Request, res: Response, next: NextFunction) {
    try {
      await this.service.unbanUser(Number(req.params.id));
      res.json({ ok: true });
    } catch (e) {
      next(e);
    }
  }
}