import { db } from "../config/db";

export const complaintsRepo = {
  async create(data: any) {
    const [result]: any = await db.execute(
      `INSERT INTO complaints 
      (user_id, establishment_id, text)
      VALUES (?, ?, ?)`,
      [
        data.userId,
        data.establishmentId,
        data.text
      ]
    );

    return { id: result.insertId, ...data };
  },

  async findAll() {
    const [rows] = await db.execute(
      `SELECT c.*, u.email 
       FROM complaints c
       JOIN users u ON u.id = c.user_id
       ORDER BY c.created_at DESC`
    );

    return rows;
  }
};