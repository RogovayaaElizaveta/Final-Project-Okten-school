import { db } from '../config/db';

export class ReviewService {

  async create(user: any, establishmentId: number, data: any) {
    await db.execute(
      `INSERT INTO reviews (user_id, establishment_id, rating, comment, bill)
       VALUES (?, ?, ?, ?, ?)`,
      [
        user.sub,
        establishmentId,
        data.rating,
        data.comment,
        data.bill
      ]
    );

    return { ok: true };
  }

  async getByEstablishment(id: number) {
    const [rows] = await db.execute(
      `SELECT * FROM reviews WHERE establishment_id=?`,
      [id]
    );

    return rows;
  }
}