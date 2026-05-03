import { db } from '../config/db';

export class PyachokService {

  async create(user: any, data: any) {
    const [result]: any = await db.execute(
      `INSERT INTO pyachok 
      (creator_id, establishment_id, date, time, description, gender, people_count, budget, payment_type)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user.sub,
        data.establishmentId,
        data.date,
        data.time,
        data.description,
        data.gender,
        data.people_count,
        data.budget,
        data.payment_type
      ]
    );

    return { id: result.insertId };
  }

  async findMatches(id: number) {
    const [rows] = await db.execute(
      `SELECT * FROM pyachok WHERE id = ?`,
      [id]
    );

    return rows[0];
  }

  async getAll(filters: any = {}) {
    let sql = `SELECT * FROM pyachok WHERE status='OPEN'`;
    const params: any[] = [];

    if (filters.gender) {
      sql += ` AND gender = ?`;
      params.push(filters.gender);
    }

    if (filters.budget) {
      sql += ` AND budget <= ?`;
      params.push(filters.budget);
    }

    sql += ` ORDER BY created_at DESC`;

    const [rows] = await db.execute(sql, params);
    return rows;
  }

  async delete(user: any, id: number) {
    await db.execute(
      `DELETE FROM pyachok WHERE id=? AND creator_id=?`,
      [id, user.sub]
    );

    return { ok: true };
  }
}