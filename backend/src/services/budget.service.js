import pool from '../config/db.js';

export const listBudgets = async (eventId) => {
  const [rows] = await pool.query(
    'SELECT * FROM budgets WHERE event_id = ? ORDER BY category ASC',
    [eventId]
  );
  return rows;
};

export const createBudget = async (payload) => {
  const { eventId, category, allocatedAmount, spentAmount = 0 } = payload;
  const [result] = await pool.query(
    `INSERT INTO budgets (event_id, category, allocated_amount, spent_amount)
     VALUES (?,?,?,?)`,
    [eventId, category, allocatedAmount, spentAmount]
  );
  return { id: result.insertId, ...payload };
};

export const updateBudget = async (id, updates) => {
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
  await pool.query(`UPDATE budgets SET ${fields.join(', ')} WHERE id = ?`, values);
  const [rows] = await pool.query('SELECT * FROM budgets WHERE id = ?', [id]);
  return rows[0];
};

export const deleteBudget = async (id) => {
  await pool.query('DELETE FROM budgets WHERE id = ?', [id]);
  return { id };
};

export const createExpense = async (payload) => {
  const { budgetId, description, amount, expenseDate } = payload;
  const [result] = await pool.query(
    `INSERT INTO expenses (budget_id, description, amount, expense_date)
     VALUES (?,?,?,?)`,
    [budgetId, description, amount, expenseDate]
  );
  await pool.query(
    'UPDATE budgets SET spent_amount = spent_amount + ? WHERE id = ?',
    [amount, budgetId]
  );
  return { id: result.insertId, ...payload };
};

