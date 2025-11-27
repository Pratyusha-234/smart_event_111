import pool from '../config/db.js';

export const listEvents = async (organizerId) => {
  const query = organizerId
    ? 'SELECT * FROM events WHERE organizer_id = ? ORDER BY start_date DESC'
    : 'SELECT * FROM events ORDER BY start_date DESC';
  const params = organizerId ? [organizerId] : [];
  const [rows] = await pool.query(query, params);
  return rows;
};

export const getEventById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM events WHERE id = ?', [id]);
  return rows[0];
};

export const createEvent = async (payload) => {
  const {
    organizerId,
    name,
    type,
    location,
    startDate,
    endDate,
    description,
    budget,
  } = payload;
  const [result] = await pool.query(
    `INSERT INTO events (
      organizer_id, name, type, location, start_date, end_date, description, budget
    ) VALUES (?,?,?,?,?,?,?,?)`,
    [organizerId, name, type, location, startDate, endDate, description, budget]
  );
  return { id: result.insertId, ...payload };
};

export const updateEvent = async (id, updates) => {
  const fields = [];
  const values = [];
  Object.entries(updates).forEach(([key, value]) => {
    if (value !== undefined) {
      fields.push(`${key} = ?`);
      values.push(value);
    }
  });
  if (!fields.length) return getEventById(id);
  values.push(id);
  await pool.query(`UPDATE events SET ${fields.join(', ')} WHERE id = ?`, values);
  return getEventById(id);
};

export const deleteEvent = async (id) => {
  await pool.query('DELETE FROM events WHERE id = ?', [id]);
  return { id };
};

