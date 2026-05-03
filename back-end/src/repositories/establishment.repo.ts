import { db } from "../config/db";

export const establishmentRepo = {

  async create(data: any) {
    const [result]: any = await db.execute(
      `INSERT INTO establishments 
      (owner_id, name, description, address, average_check, latitude, longitude, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.ownerId,
        data.name,
        data.description,
        data.address,
        data.averageCheck,
        data.latitude,
        data.longitude,
        "PENDING"
      ]
    );

    return { id: result.insertId };
  },

  async findAll() {
    const [rows] = await db.execute(
      "SELECT * FROM establishments WHERE status = 'APPROVED'"
    );

    return rows;
  },

  async findById(id: number) {
    const [rows]: any = await db.execute(
      "SELECT * FROM establishments WHERE id = ?",
      [id]
    );

    return rows[0] || null;
  }
};