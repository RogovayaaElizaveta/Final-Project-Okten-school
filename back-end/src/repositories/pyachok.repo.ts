import { db } from "../config/db";

export const pyachokRepo = {

  async create(data: any) {
    const [result]: any = await db.execute(
      `INSERT INTO pyachok 
      (creator_id, establishment_id, date, time, description, gender, people_count, budget, payment_type)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.userId,
        data.establishmentId,
        data.date,
        data.time,
        data.description,
        data.gender,
        data.peopleCount,
        data.budget,
        data.paymentType
      ]
    );

    return { id: result.insertId };
  },

  async getAll() {
    const [rows] = await db.execute(
      "SELECT * FROM pyachok ORDER BY created_at DESC"
    );

    return rows;
  }
};