import { db } from '../config/db';

export class FavoriteService {
  async add(userId: number, establishmentId: number) {
    await db.execute(
      `INSERT IGNORE INTO favorites (user_id, establishment_id)
       VALUES (?, ?)`,
      [userId, establishmentId]
    );

    return { ok: true };
  }

  async remove(userId: number, establishmentId: number) {
    await db.execute(
      `DELETE FROM favorites 
       WHERE user_id = ? AND establishment_id = ?`,
      [userId, establishmentId]
    );

    return { ok: true };
  }

  async getUserFavorites(userId: number) {
    const [rows] = await db.execute(
      `SELECT e.*
       FROM favorites f
       JOIN establishments e ON e.id = f.establishment_id
       WHERE f.user_id = ?`,
      [userId]
    );

    return rows;
  }
}