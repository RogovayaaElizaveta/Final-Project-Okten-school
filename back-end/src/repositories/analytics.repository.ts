import { db } from "../config/db";

export const analyticsRepo = {

  async addView(establishmentId: number, userId: number | null = null) {
    await db.execute(
      `INSERT INTO establishment_views (establishment_id, user_id)
       VALUES (?, ?)`,
      [establishmentId, userId]
    );
  },

  async getEstablishmentStats(establishmentId: number) {
    const [rows]: any = await db.execute(
      `SELECT COUNT(*) as totalViews
       FROM establishment_views
       WHERE establishment_id = ?`,
      [establishmentId]
    );

    return {
      views: rows[0].totalViews
    };
  },

  async getViewsByDate(establishmentId: number) {
    const [rows] = await db.execute(
      `SELECT DATE(viewed_at) as date, COUNT(*) as count
       FROM establishment_views
       WHERE establishment_id = ?
       GROUP BY DATE(viewed_at)
       ORDER BY date DESC`,
      [establishmentId]
    );

    return rows;
  },

  async getGlobalStats() {
    const [users]: any = await db.execute(
      "SELECT COUNT(*) as total FROM users"
    );

    const [establishments]: any = await db.execute(
      "SELECT COUNT(*) as total FROM establishments"
    );

    const [reviews]: any = await db.execute(
      "SELECT COUNT(*) as total FROM reviews"
    );

    const [views]: any = await db.execute(
      "SELECT COUNT(*) as total FROM establishment_views"
    );

    return {
      users: users[0].total,
      establishments: establishments[0].total,
      reviews: reviews[0].total,
      views: views[0].total
    };
  }
};