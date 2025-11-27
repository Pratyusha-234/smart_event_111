import pool from '../config/db.js';

export const listGuests = async (eventId) => {
  const [rows] = await pool.query(
    'SELECT * FROM guests WHERE event_id = ? ORDER BY name ASC',
    [eventId]
  );
  return rows;
};

export const createGuest = async (payload) => {
  const { eventId, name, email, phone, rsvpStatus } = payload;
  const [result] = await pool.query(
    `INSERT INTO guests (event_id, name, email, phone, rsvp_status)
     VALUES (?,?,?,?,?)`,
    [eventId, name, email, phone, rsvpStatus]
  );
  return { id: result.insertId, ...payload };
};

export const updateGuest = async (id, updates) => {
  const fields = [];
  const values = [];
  Object.entries(updates).forEach(([key, value]) => {
    if (value !== undefined) {
      const column = key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
      fields.push(`${column} = ?`);
      values.push(value);
    }
  });
  if (!fields.length) return { id };
  values.push(id);
  await pool.query(`UPDATE guests SET ${fields.join(', ')} WHERE id = ?`, values);
  const [rows] = await pool.query('SELECT * FROM guests WHERE id = ?', [id]);
  return rows[0];
};

export const deleteGuest = async (id) => {
  await pool.query('DELETE FROM guests WHERE id = ?', [id]);
  return { id };
};

