import { db } from "../config/db";

export const userRepo = {

  async createUser(name: string, email: string, password: string, role: string = "USER") {
    const [result]: any = await db.execute(
      `INSERT INTO users 
      (name, email, password, role, is_18_plus_confirmed, is_banned)
      VALUES (?, ?, ?, ?, false, false)`,
      [name, email, password, role]
    );

    return { id: result.insertId, email, role };
  },

  async findByEmail(email: string) {
    const [rows]: any = await db.execute(
      "SELECT * FROM users WHERE email = ? LIMIT 1",
      [email]
    );

    return rows[0] || null;
  },

  async findById(id: number) {
    const [rows]: any = await db.execute(
      "SELECT id, name, email, role, is_banned, is_18_plus_confirmed FROM users WHERE id = ?",
      [id]
    );

    return rows[0] || null;
  }
};