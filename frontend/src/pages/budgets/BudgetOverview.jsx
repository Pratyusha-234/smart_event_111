import { useEffect, useState } from 'react';
import { fetchEvents } from '../../api/events.js';
import { fetchBudgets } from '../../api/budgets.js';

const BudgetOverview = () => {
  const [eventId, setEventId] = useState('');
  const [events, setEvents] = useState([]);
  const [budgets, setBudgets] = useState([]);

  useEffect(() => {
    fetchEvents().then((data) => {
      setEvents(data);
      if (data[0]) setEventId(data[0].id);
    });
  }, []);

  useEffect(() => {
    if (!eventId) return;
    fetchBudgets(eventId).then(setBudgets);
  }, [eventId]);

  const totalAllocated = budgets.reduce(
    (sum, budget) => sum + Number(budget.allocated_amount || 0),
    0
  );
  const totalSpent = budgets.reduce(
    (sum, budget) => sum + Number(budget.spent_amount || 0),
    0
  );

  return (
    <section>
      <header className="section-header">
        <h2>Budget Overview</h2>
        <select value={eventId} onChange={(e) => setEventId(e.target.value)}>
          {events.map((event) => (
            <option key={event.id} value={event.id}>
              {event.name}
            </option>
          ))}
        </select>
      </header>
      <div className="dashboard-grid">
        <div className="card">
          <h3>Allocated</h3>
          <p>₹{totalAllocated.toFixed(2)}</p>
        </div>
        <div className="card">
          <h3>Spent</h3>
          <p>₹{totalSpent.toFixed(2)}</p>
        </div>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Category</th>
            <th>Allocated</th>
            <th>Spent</th>
          </tr>
        </thead>
        <tbody>
          {budgets.map((budget) => (
            <tr key={budget.id}>
              <td>{budget.category}</td>
              <td>₹{budget.allocated_amount}</td>
              <td>₹{budget.spent_amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default BudgetOverview;

