import pool from '../config/db.js';

/**
 * Get all expenses for a budget
 */
export const listExpenses = async (budgetId) => {
  const [rows] = await pool.query(
    'SELECT * FROM expenses WHERE budget_id = ? ORDER BY expense_date DESC',
    [budgetId]
  );
  return rows;
};

/**
 * Get expense by ID
 */
export const getExpenseById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM expenses WHERE id = ?', [id]);
  return rows[0];
};

/**
 * Create expense and update budget spent_amount
 */
export const createExpense = async (payload) => {
  const { budgetId, description, amount, expenseDate } = payload;
  
  // Start transaction
  const connection = await pool.getConnection();
  await connection.beginTransaction();
  
  try {
    // Insert expense
    const [result] = await connection.query(
      `INSERT INTO expenses (budget_id, description, amount, expense_date)
       VALUES (?,?,?,?)`,
      [budgetId, description, amount, expenseDate]
    );
    
    // Update budget spent_amount
    await connection.query(
      'UPDATE budgets SET spent_amount = spent_amount + ? WHERE id = ?',
      [amount, budgetId]
    );
    
    await connection.commit();
    return { id: result.insertId, ...payload };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

/**
 * Update expense and adjust budget spent_amount
 */
export const updateExpense = async (id, updates) => {
  // Get current expense to calculate difference
  const currentExpense = await getExpenseById(id);
  if (!currentExpense) {
    const error = new Error('Expense not found');
    error.status = 404;
    throw error;
  }
  
  const connection = await pool.getConnection();
  await connection.beginTransaction();
  
  try {
    const fields = [];
    const values = [];
    Object.entries(updates).forEach(([key, value]) => {
      if (value !== undefined) {
        const column = key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
        fields.push(`${column} = ?`);
        values.push(value);
      }
    });
    
    if (fields.length) {
      values.push(id);
      await connection.query(
        `UPDATE expenses SET ${fields.join(', ')} WHERE id = ?`,
        values
      );
      
      // If amount changed, update budget
      if (updates.amount !== undefined && updates.amount !== currentExpense.amount) {
        const amountDiff = updates.amount - currentExpense.amount;
        await connection.query(
          'UPDATE budgets SET spent_amount = spent_amount + ? WHERE id = ?',
          [amountDiff, currentExpense.budget_id]
        );
      }
    }
    
    await connection.commit();
    return getExpenseById(id);
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

/**
 * Delete expense and update budget spent_amount
 */
export const deleteExpense = async (id) => {
  const expense = await getExpenseById(id);
  if (!expense) {
    const error = new Error('Expense not found');
    error.status = 404;
    throw error;
  }
  
  const connection = await pool.getConnection();
  await connection.beginTransaction();
  
  try {
    // Delete expense
    await connection.query('DELETE FROM expenses WHERE id = ?', [id]);
    
    // Update budget spent_amount
    await connection.query(
      'UPDATE budgets SET spent_amount = spent_amount - ? WHERE id = ?',
      [expense.amount, expense.budget_id]
    );
    
    await connection.commit();
    return { id };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

/**
 * Get expenses for an event (through budgets)
 */
export const getEventExpenses = async (eventId) => {
  const [rows] = await pool.query(
    `SELECT 
      e.id,
      e.budget_id,
      e.description,
      e.amount,
      e.expense_date,
      b.category as budget_category
    FROM expenses e
    INNER JOIN budgets b ON e.budget_id = b.id
    WHERE b.event_id = ?
    ORDER BY e.expense_date DESC`,
    [eventId]
  );
  return rows;
};

