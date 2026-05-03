import { db } from '../config/db';

export class UserService {

  async getProfile(userId: number) {
    const [rows]: any = await db.execute(
      'SELECT id, name, email, role, phone, avatar FROM users WHERE id = ?',
      [userId]
    );

    return rows[0];
  }

  async updateProfile(userId: number, data: any) {
    await db.execute(
      `UPDATE users 
       SET name = ?, phone = ?, avatar = ?, is_18_plus_confirmed = ?
       WHERE id = ?`,
      [
        data.name,
        data.phone,
        data.avatar,
        data.is18PlusConfirmed ?? false,
        userId
      ]
    );

    return { ok: true };
  }

  async getAll() {
    const [rows] = await db.execute(
      'SELECT id, name, email, role FROM users ORDER BY created_at DESC'
    );

    return rows;
  }

  async banUser(userId: number) {
    await db.execute(
      'UPDATE users SET is_banned = TRUE WHERE id = ?',
      [userId]
    );

    return { ok: true };
  }

  async unbanUser(userId: number) {
    await db.execute(
      'UPDATE users SET is_banned = FALSE WHERE id = ?',
      [userId]
    );

    return { ok: true };
  }
}