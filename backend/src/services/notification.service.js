import pool from '../config/db.js';

export const listNotifications = async (userId) => {
  const [rows] = await pool.query(
    'SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC',
    [userId]
  );
  return rows;
};

export const markAsRead = async (id) => {
  await pool.query('UPDATE notifications SET is_read = 1 WHERE id = ?', [id]);
  const [rows] = await pool.query('SELECT * FROM notifications WHERE id = ?', [id]);
  return rows[0];
};

export const createNotification = async (payload) => {
  const { userId, type, message } = payload;
  const [result] = await pool.query(
    `INSERT INTO notifications (user_id, type, message)
     VALUES (?,?,?)`,
    [userId, type, message]
  );
  return { id: result.insertId, ...payload };
};

