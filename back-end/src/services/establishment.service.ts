import { db } from '../config/db';

export class EstablishmentService {

  async create(user: any, data: any) {
    const [result]: any = await db.execute(
      `INSERT INTO establishments 
      (owner_id, name, description, address, average_check, latitude, longitude, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'PENDING')`,
      [
        user.sub,
        data.name,
        data.description,
        data.address,
        data.averageCheck,
        data.latitude,
        data.longitude
      ]
    );

    return { id: result.insertId };
  }

  async getAll(query: any) {
    let sql = `SELECT * FROM establishments WHERE status = 'APPROVED'`;
    const params: any[] = [];

    if (query.search) {
      sql += ` AND name LIKE ?`;
      params.push(`%${query.search}%`);
    }

    if (query.category) {
      sql += ` AND category = ?`;
      params.push(query.category);
    }

    if (query.minCheck) {
      sql += ` AND average_check >= ?`;
      params.push(query.minCheck);
    }

    if (query.maxCheck) {
      sql += ` AND average_check <= ?`;
      params.push(query.maxCheck);
    }


    if (query.sort === 'rating') sql += ` ORDER BY rating DESC`;
    else if (query.sort === 'check') sql += ` ORDER BY average_check ASC`;
    else sql += ` ORDER BY created_at DESC`;

    const [rows] = await db.execute(sql, params);
    return rows;
  }

  async getById(id: number) {
    const [rows]: any = await db.execute(
      'SELECT * FROM establishments WHERE id = ?',
      [id]
    );

    return rows[0];
  }

  async update(user: any, id: number, data: any) {
    await db.execute(
      `UPDATE establishments 
       SET name=?, description=?, address=?, average_check=?, latitude=?, longitude=?
       WHERE id=? AND owner_id=?`,
      [
        data.name,
        data.description,
        data.address,
        data.averageCheck,
        data.latitude,
        data.longitude,
        id,
        user.sub
      ]
    );

    return { ok: true };
  }

  async delete(user: any, id: number) {
    await db.execute(
      'DELETE FROM establishments WHERE id = ? AND owner_id = ?',
      [id, user.sub]
    );

    return { ok: true };
  }

  async moderate(id: number, status: string) {
    await db.execute(
      'UPDATE establishments SET status = ? WHERE id = ?',
      [status, id]
    );

    return { ok: true };
  }


  async getNearby(lat: number, lng: number) {
    const [rows] = await db.execute(
      `SELECT *, 
      (6371 * acos(
        cos(radians(?)) * cos(radians(latitude)) *
        cos(radians(longitude) - radians(?)) +
        sin(radians(?)) * sin(radians(latitude))
      )) AS distance
      FROM establishments
      WHERE status='APPROVED'
      ORDER BY distance ASC`,
      [lat, lng, lat]
    );

    return rows;
  }
}