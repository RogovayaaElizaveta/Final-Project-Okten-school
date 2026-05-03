import { db } from "../config/db";

export const newsRepo = {
  async create(data: any) {
    const [result]: any = await db.execute(
      `INSERT INTO news (title, content, type, establishment_id, is_paid)
       VALUES (?, ?, ?, ?, ?)`,
      [
        data.title,
        data.content,
        data.type,
        data.establishmentId,
        data.isPaid || false
      ]
    );

    return { id: result.insertId, ...data };
  },

  async getAll(type?: string) {
    let sql = "SELECT * FROM news";
    const params: any[] = [];

    if (type) {
      sql += " WHERE type = ?";
      params.push(type);
    }

    sql += " ORDER BY created_at DESC";

    const [rows] = await db.execute(sql, params);
    return rows;
  }
};