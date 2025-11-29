import { useEffect, useState } from "react";
import { fetchEvents } from "../../api/events.js";
import {
  fetchBudgets,
  createBudget,
  updateBudget,
  deleteBudget,
  createExpense,
} from "../../api/budgets.js";
import { fetchExpenses, deleteExpense } from "../../api/expenses.js";
import { useAuth } from "../../context/AuthContext.jsx";

const BudgetOverview = () => {
  const { user } = useAuth();
  const [eventId, setEventId] = useState("");
  const [events, setEvents] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [showBudgetForm, setShowBudgetForm] = useState(false);
  const [showExpenseForm, setShowExpenseForm] = useState(null);
  const [newBudget, setNewBudget] = useState({
    category: "",
    allocatedAmount: "",
  });
  const [newExpense, setNewExpense] = useState({
    description: "",
    amount: "",
    expenseDate: "",
  });

  useEffect(() => {
    loadEvents();
  }, []);

  useEffect(() => {
    if (eventId) {
      loadBudgets();
      loadExpenses();
    }
  }, [eventId]);

  const loadEvents = async () => {
    try {
      const data = await fetchEvents();
      setEvents(data);
      if (data[0]) setEventId(data[0].id);
    } catch (err) {
      console.error("Failed to load events:", err);
    }
  };

  const loadBudgets = async () => {
    try {
      const data = await fetchBudgets(eventId);
      setBudgets(data);
    } catch (err) {
      console.error("Failed to load budgets:", err);
    }
  };

  const loadExpenses = async () => {
    try {
      const data = await fetchExpenses({ eventId });
      setExpenses(data);
    } catch (err) {
      console.error("Failed to load expenses:", err);
    }
  };

  const handleCreateBudget = async (e) => {
    e.preventDefault();
    try {
      await createBudget({
        ...newBudget,
        eventId,
        allocatedAmount: Number(newBudget.allocatedAmount),
      });
      setShowBudgetForm(false);
      setNewBudget({ category: "", allocatedAmount: "" });
      loadBudgets();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create budget");
    }
  };

  const handleCreateExpense = async (e, budgetId) => {
    e.preventDefault();
    try {
      await createExpense(budgetId, {
        ...newExpense,
        amount: Number(newExpense.amount),
        expenseDate:
          newExpense.expenseDate || new Date().toISOString().split("T")[0],
      });
      setShowExpenseForm(null);
      setNewExpense({ description: "", amount: "", expenseDate: "" });
      loadBudgets();
      loadExpenses();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create expense");
    }
  };

  const handleDeleteBudget = async (id) => {
    if (
      !window.confirm(
        "Are you sure? This will also delete all related expenses."
      )
    )
      return;
    try {
      await deleteBudget(id);
      loadBudgets();
      loadExpenses();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete budget");
    }
  };

  const handleDeleteExpense = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?"))
      return;
    try {
      await deleteExpense(id);
      loadBudgets();
      loadExpenses();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete expense");
    }
  };

  const totalAllocated = budgets.reduce(
    (sum, budget) => sum + Number(budget.allocated_amount || 0),
    0
  );
  const totalSpent = budgets.reduce(
    (sum, budget) => sum + Number(budget.spent_amount || 0),
    0
  );
  const canEdit = user?.role === "ADMIN" || user?.role === "ORGANIZER";

  return (
    <section>
      <header className="section-header">
        <h2>Budget Overview</h2>
        <div>
          <select
            value={eventId}
            onChange={(e) => setEventId(e.target.value)}
            style={{ marginRight: "1rem", padding: "0.5rem" }}
          >
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.name}
              </option>
            ))}
          </select>
          {canEdit && (
            <button
              onClick={() => setShowBudgetForm(!showBudgetForm)}
              className="btn btn-primary"
            >
              {showBudgetForm ? "Cancel" : "Add Budget"}
            </button>
          )}
        </div>
      </header>

      {showBudgetForm && canEdit && (
        <form
          onSubmit={handleCreateBudget}
          className="grid-form"
          style={{
            marginBottom: "2rem",
            background: "white",
            padding: "1.5rem",
            borderRadius: "8px",
          }}
        >
          <label>
            Category
            <input
              value={newBudget.category}
              onChange={(e) =>
                setNewBudget({ ...newBudget, category: e.target.value })
              }
              required
            />
          </label>
          <label>
            Allocated Amount
            <input
              type="number"
              step="0.01"
              value={newBudget.allocatedAmount}
              onChange={(e) =>
                setNewBudget({ ...newBudget, allocatedAmount: e.target.value })
              }
              required
            />
          </label>
          <div className="full">
            <button type="submit" className="btn btn-primary">
              Create Budget
            </button>
          </div>
        </form>
      )}

      <div className="dashboard-grid" style={{ marginBottom: "2rem" }}>
        <div className="card">
          <h3>Total Allocated</h3>
          <p>${totalAllocated.toLocaleString()}</p>
        </div>
        <div className="card">
          <h3>Total Spent</h3>
          <p>${totalSpent.toLocaleString()}</p>
        </div>
        <div className="card">
          <h3>Remaining</h3>
          <p>${(totalAllocated - totalSpent).toLocaleString()}</p>
        </div>
        <div className="card">
          <h3>Utilization</h3>
          <p>
            {totalAllocated > 0
              ? ((totalSpent / totalAllocated) * 100).toFixed(1)
              : 0}
            %
          </p>
        </div>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Category</th>
            <th>Allocated</th>
            <th>Spent</th>
            <th>Remaining</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {budgets.map((budget) => {
            const remaining =
              Number(budget.allocated_amount || 0) -
              Number(budget.spent_amount || 0);
            return (
              <tr key={budget.id}>
                <td>
                  <strong>{budget.category}</strong>
                </td>
                <td>
                  ${Number(budget.allocated_amount || 0).toLocaleString()}
                </td>
                <td>${Number(budget.spent_amount || 0).toLocaleString()}</td>
                <td
                  style={{ color: remaining < 0 ? "var(--error)" : "inherit" }}
                >
                  ${remaining.toLocaleString()}
                </td>
                <td>
                  {canEdit && (
                    <>
                      <button
                        onClick={() =>
                          setShowExpenseForm(
                            showExpenseForm === budget.id ? null : budget.id
                          )
                        }
                        className="btn btn-secondary"
                        style={{ marginRight: "0.5rem", fontSize: "0.85rem" }}
                      >
                        {showExpenseForm === budget.id
                          ? "Cancel"
                          : "Add Expense"}
                      </button>
                      <button
                        onClick={() => handleDeleteBudget(budget.id)}
                        className="btn"
                        style={{
                          background: "var(--error)",
                          color: "white",
                          fontSize: "0.85rem",
                        }}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {showExpenseForm && canEdit && (
        <form
          onSubmit={(e) => handleCreateExpense(e, showExpenseForm)}
          className="grid-form"
          style={{
            marginTop: "1rem",
            background: "var(--bg-gray)",
            padding: "1.5rem",
            borderRadius: "8px",
          }}
        >
          <h3>
            Add Expense to{" "}
            {budgets.find((b) => b.id === showExpenseForm)?.category}
          </h3>
          <label>
            Description
            <input
              value={newExpense.description}
              onChange={(e) =>
                setNewExpense({ ...newExpense, description: e.target.value })
              }
              required
            />
          </label>
          <label>
            Amount
            <input
              type="number"
              step="0.01"
              value={newExpense.amount}
              onChange={(e) =>
                setNewExpense({ ...newExpense, amount: e.target.value })
              }
              required
            />
          </label>
          <label>
            Date
            <input
              type="date"
              value={newExpense.expenseDate}
              onChange={(e) =>
                setNewExpense({ ...newExpense, expenseDate: e.target.value })
              }
            />
          </label>
          <div className="full">
            <button type="submit" className="btn btn-primary">
              Add Expense
            </button>
          </div>
        </form>
      )}

      {expenses.length > 0 && (
        <div style={{ marginTop: "2rem" }}>
          <h3>Recent Expenses</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Category</th>
                {canEdit && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {expenses.slice(0, 20).map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.description}</td>
                  <td>${Number(expense.amount || 0).toLocaleString()}</td>
                  <td>
                    {expense.expense_date
                      ? new Date(expense.expense_date).toLocaleDateString()
                      : "-"}
                  </td>
                  <td>{expense.budget_category || "-"}</td>
                  {canEdit && (
                    <td>
                      <button
                        onClick={() => handleDeleteExpense(expense.id)}
                        className="btn"
                        style={{
                          background: "var(--error)",
                          color: "white",
                          fontSize: "0.85rem",
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default BudgetOverview;
