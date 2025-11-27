import pool from '../config/db.js';
import { success } from '../utils/response.js';

export const getMe = async (req, res) =>
  success(res, {
    id: req.user.id,
    role: req.user.role,
    email: req.user.email,
  });

export const updateMe = async (req, res, next) => {
  try {
    const { firstName, lastName, phone } = req.body;
    await pool.query(
      'UPDATE users SET first_name = ?, last_name = ?, phone = ? WHERE id = ?',
      [firstName, lastName, phone, req.user.id]
    );
    return success(res, { firstName, lastName, phone }, 'Profile updated');
  } catch (error) {
    return next(error);
  }
};

export const getUsers = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, first_name, last_name, email, role, status FROM users'
    );
    return success(res, rows);
  } catch (error) {
    return next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { status, role } = req.body;
    await pool.query('UPDATE users SET status = ?, role = ? WHERE id = ?', [
      status,
      role,
      req.params.id,
    ]);
    return success(res, {}, 'User updated');
  } catch (error) {
    return next(error);
  }
};

