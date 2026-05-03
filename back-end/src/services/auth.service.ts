import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { db } from '../config/db';
import { config } from '../config/env';
import { AppError } from '../utils/appError';

export class AuthService {

  async register(data: any) {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const [result]: any = await db.execute(
      `INSERT INTO users (name, email, password, role, is_18_plus_confirmed)
       VALUES (?, ?, ?, 'USER', ?)`,
      [
        data.name,
        data.email,
        hashedPassword,
        data.is18PlusConfirmed ?? false
      ]
    );

    return { id: result.insertId };
  }

  async login(email: string, password: string) {
    const [rows]: any = await db.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    const user = rows[0];
    if (!user) throw new AppError('User not found', 404);
    if (user.is_banned) throw new AppError('User is banned', 403);

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) throw new AppError('Invalid credentials', 401);

    const payload = { sub: user.id, role: user.role };

    const accessToken = jwt.sign(payload, config.JWT_ACCESS_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign(payload, config.JWT_REFRESH_SECRET, { expiresIn: '7d' });

    await db.execute(
      `INSERT INTO refresh_tokens (user_id, token, expires_at)
       VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 7 DAY))`,
      [user.id, refreshToken]
    );

    return { accessToken, refreshToken };
  }

  async refresh(token: string) {
    const payload: any = jwt.verify(token, config.JWT_REFRESH_SECRET);

    return {
      accessToken: jwt.sign(
        { sub: payload.sub, role: payload.role },
        config.JWT_ACCESS_SECRET,
        { expiresIn: '15m' }
      )
    };
  }

  async logout(token: string) {
    await db.execute(
      'DELETE FROM refresh_tokens WHERE token = ?',
      [token]
    );
  }
}