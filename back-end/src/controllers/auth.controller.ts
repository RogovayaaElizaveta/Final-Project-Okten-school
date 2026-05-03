import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';

export class AuthController {
  private service = new AuthService();

  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await this.service.register(req.body);
      res.status(201).json(user);
    } catch (e) {
      next(e);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const tokens = await this.service.login(
        req.body.email,
        req.body.password
      );
      res.json(tokens);
    } catch (e) {
      next(e);
    }
  }

  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const tokens = await this.service.refresh(req.body.refreshToken);
      res.json(tokens);
    } catch (e) {
      next(e);
    }
  }

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      await this.service.logout(req.body.refreshToken);
      res.json({ ok: true });
    } catch (e) {
      next(e);
    }
  }
}