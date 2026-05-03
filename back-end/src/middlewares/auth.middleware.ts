import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/env';
import { Role } from '../enums/roles.enum';

interface JwtPayload {
  sub: number;
  role: Role;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export const authMiddleware =
  (allowedRoles: Role[] = []) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader) {
        return res.status(401).json({ message: 'No token provided' });
      }

      const token = authHeader.split(' ')[1];

      const payload = jwt.verify(
        token,
        config.JWT_ACCESS_SECRET
      ) as JwtPayload;

      req.user = {
        sub: payload.sub,
        role: payload.role
      };

      if (
        allowedRoles.length > 0 &&
        !allowedRoles.includes(payload.role)
      ) {
        return res.status(403).json({ message: 'Forbidden' });
      }

      next();
    } catch {
      return res.status(401).json({ message: 'Invalid token' });
    }
  };