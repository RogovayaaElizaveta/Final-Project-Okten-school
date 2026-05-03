import { db } from "../config/db";

export const reviewRepo = {
  async create(data: any) {
    const [result]: any = await db.execute(
      `INSERT INTO reviews (user_id, establishment_id, rating, comment, bill)
       VALUES (?, ?, ?, ?, ?)`,
      [
        data.userId,
        data.establishmentId,
        data.rating,
        data.comment,
        data.bill
      ]
    );

    return { id: result.insertId, ...data };
  },

  async getByEstablishment(establishmentId: number) {
    const [rows] = await db.execute(
      "SELECT * FROM reviews WHERE establishment_id = ?",
      [establishmentId]
    );

    return rows;
  }
};