import { db } from '../config/db';
import bcrypt from 'bcrypt';

export class AdminService {

  async getPendingEstablishments() {
    const [rows] = await db.execute(
      "SELECT * FROM establishments WHERE status = 'PENDING'"
    );
    return rows;
  }

  async approveEstablishment(id: number, adminId: number) {
    await db.execute(
      `UPDATE establishments 
       SET status = 'APPROVED', moderated_by = ?, moderated_at = NOW()
       WHERE id = ?`,
      [adminId, id]
    );

    return { ok: true };
  }

  async rejectEstablishment(id: number, adminId: number) {
    await db.execute(
      `UPDATE establishments 
       SET status = 'REJECTED', moderated_by = ?, moderated_at = NOW()
       WHERE id = ?`,
      [adminId, id]
    );

    return { ok: true };
  }

  async createOwner(data: any) {
    const hashed = data.password
      ? await bcrypt.hash(data.password, 10)
      : null;

    const [result]: any = await db.execute(
      `INSERT INTO users (name, email, password, role, is_18_plus_confirmed)
       VALUES (?, ?, ?, 'OWNER', true)`,
      [
        data.name || 'Owner',
        data.email,
        hashed
      ]
    );

    return { userId: result.insertId };
  }

  async banUser(userId: number) {
    await db.execute(
      `UPDATE users SET is_banned = TRUE WHERE id = ?`,
      [userId]
    );

    return { ok: true };
  }

  async unbanUser(userId: number) {
    await db.execute(
      `UPDATE users SET is_banned = FALSE WHERE id = ?`,
      [userId]
    );

    return { ok: true };
  }

  async getStats() {
    const [[users]]: any = await db.execute('SELECT COUNT(*) as count FROM users');
    const [[est]]: any = await db.execute('SELECT COUNT(*) as count FROM establishments');
    const [[rev]]: any = await db.execute('SELECT COUNT(*) as count FROM reviews');
    const [[views]]: any = await db.execute('SELECT COUNT(*) as count FROM establishment_views');

    return {
      totalUsers: users.count,
      totalEstablishments: est.count,
      totalReviews: rev.count,
      totalViews: views.count
    };
  }
}