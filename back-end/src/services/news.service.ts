import { db } from '../config/db';

export class NewsService {

  async create(data: any) {
    await db.execute(
      `INSERT INTO news (title, content, type, establishment_id, is_paid)
       VALUES (?, ?, ?, ?, ?)`,
      [
        data.title,
        data.content,
        data.type,
        data.establishmentId || null,
        data.isPaid || false
      ]
    );

    return { ok: true };
  }

  async getAll(query: any) {
    let sql = `SELECT * FROM news WHERE 1=1`;
    const params: any[] = [];

    if (query.type) {
      sql += ` AND type = ?`;
      params.push(query.type);
    }

    sql += ` ORDER BY created_at DESC`;

    const [rows] = await db.execute(sql, params);
    return rows;
  }
}