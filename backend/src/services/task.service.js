import pool from '../config/db.js';

export const listTasks = async (eventId) => {
  const [rows] = await pool.query(
    'SELECT * FROM tasks WHERE event_id = ? ORDER BY due_date ASC',
    [eventId]
  );
  return rows;
};

export const createTask = async (payload) => {
  const {
    eventId,
    title,
    description,
    assigneeId,
    priority,
    status,
    dueDate,
  } = payload;
  const [result] = await pool.query(
    `INSERT INTO tasks (event_id, title, description, assignee_id, priority, status, due_date)
     VALUES (?,?,?,?,?,?,?)`,
    [eventId, title, description, assigneeId, priority, status, dueDate]
  );
  return { id: result.insertId, ...payload };
};

export const updateTask = async (id, updates) => {
  const fields = [];
  const values = [];
  Object.entries(updates).forEach(([key, value]) => {
    if (value !== undefined) {
      fields.push(`${key} = ?`);
      values.push(value);
    }
  });
  if (!fields.length) return { id };
  values.push(id);
  await pool.query(`UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`, values);
  const [rows] = await pool.query('SELECT * FROM tasks WHERE id = ?', [id]);
  return rows[0];
};

export const deleteTask = async (id) => {
  await pool.query('DELETE FROM tasks WHERE id = ?', [id]);
  return { id };
};

