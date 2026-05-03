import { Request, Response, NextFunction } from 'express';
import { db } from '../config/db';

export class OnboardingController {


  async getWarnings(req: Request, res: Response, next: NextFunction) {
    try {
      res.json({
        ageWarning: "Вам має бути 18+ для використання цього додатку",
        safetyWarning:
          "Адміністрація застерігає вас бути обережними та не зустрічатися з незнайомими людьми у небезпечних або невідомих місцях",
        termsRequired: true
      });
    } catch (e) {
      next(e);
    }
  }


  async confirmAge(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      await db.execute(
        `UPDATE users SET is_18_plus_confirmed = TRUE WHERE id = ?`,
        [user.sub]
      );

      res.json({
        ok: true,
        message: "Age confirmed"
      });
    } catch (e) {
      next(e);
    }
  }


  async acceptTerms(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      await db.execute(
        `UPDATE users SET is_18_plus_confirmed = TRUE WHERE id = ?`,
        [user.sub]
      );

      res.json({
        ok: true,
        message: "Terms accepted"
      });
    } catch (e) {
      next(e);
    }
  }


  async status(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;

      const [rows]: any = await db.execute(
        `SELECT is_18_plus_confirmed FROM users WHERE id = ?`,
        [user.sub]
      );

      res.json({
        isCompleted: rows[0]?.is_18_plus_confirmed || false
      });
    } catch (e) {
      next(e);
    }
  }
}