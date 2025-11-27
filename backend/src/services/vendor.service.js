import pool from '../config/db.js';

export const listVendors = async () => {
  const [rows] = await pool.query('SELECT * FROM vendors ORDER BY name ASC');
  return rows;
};

export const createVendor = async (payload) => {
  const { name, serviceType, contactEmail, contactPhone, userId } = payload;
  const [result] = await pool.query(
    `INSERT INTO vendors (name, service_type, contact_email, contact_phone, user_id)
     VALUES (?,?,?,?,?)`,
    [name, serviceType, contactEmail, contactPhone, userId]
  );
  return { id: result.insertId, ...payload };
};

export const getVendor = async (id) => {
  const [rows] = await pool.query('SELECT * FROM vendors WHERE id = ?', [id]);
  return rows[0];
};

export const updateVendor = async (id, updates) => {
  const fields = [];
  const values = [];
  Object.entries(updates).forEach(([key, value]) => {
    if (value !== undefined) {
      const column = key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
      fields.push(`${column} = ?`);
      values.push(value);
    }
  });
  if (!fields.length) return getVendor(id);
  values.push(id);
  await pool.query(`UPDATE vendors SET ${fields.join(', ')} WHERE id = ?`, values);
  return getVendor(id);
};

export const deleteVendor = async (id) => {
  await pool.query('DELETE FROM vendors WHERE id = ?', [id]);
  return { id };
};

