import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchEvent, deleteEvent, getEventVendors } from '../../api/events.js';
import { fetchTasks } from '../../api/tasks.js';
import { fetchGuests } from '../../api/guests.js';
import { fetchBudgets } from '../../api/budgets.js';
import { fetchExpenses } from '../../api/expenses.js';
import { useAuth } from '../../context/AuthContext.jsx';

const EventDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [guests, setGuests] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [eventData, tasksData, guestsData, vendorsData, budgetsData, expensesData] = await Promise.all([
        fetchEvent(id),
        fetchTasks(id),
        fetchGuests(id),
        getEventVendors(id),
        fetchBudgets(id),
        fetchExpenses({ eventId: id }),
      ]);
      setEvent(eventData);
      setTasks(tasksData);
      setGuests(guestsData);
      setVendors(vendorsData);
      setBudgets(budgetsData);
      setExpenses(expensesData);
    } catch (err) {
      console.error('Failed to load event data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    try {
      await deleteEvent(id);
      navigate('/events');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete event');
    }
  };

  if (loading) return <div className="loading-spinner">Loading event...</div>;
  if (!event) return <div className="error">Event not found</div>;

  const canEdit = user?.role === 'ADMIN' || user?.role === 'ORGANIZER';
  const canDelete = user?.role === 'ADMIN';
  const totalBudget = budgets.reduce((sum, b) => sum + Number(b.allocated_amount || 0), 0);
  const totalSpent = budgets.reduce((sum, b) => sum + Number(b.spent_amount || 0), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);

  return (
    <section>
      <header className="section-header">
        <h2>{event.name}</h2>
        <div>
          {canEdit && (
            <Link to={`/events/${id}/edit`} className="btn btn-primary" style={{ marginRight: '0.5rem' }}>
              Edit
            </Link>
          )}
          {canDelete && (
            <button onClick={handleDelete} className="btn" style={{ background: 'var(--error)', color: 'white' }}>
              Delete
            </button>
          )}
        </div>
      </header>

      <div className="dashboard-grid" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <h3>Status</h3>
          <p>
            <span className={`status-badge status-${event.status?.toLowerCase() || 'planned'}`}>
              {event.status || 'PLANNED'}
            </span>
          </p>
        </div>
        <div className="card">
          <h3>Type</h3>
          <p>{event.type || '-'}</p>
        </div>
        <div className="card">
          <h3>Location</h3>
          <p>{event.location || '-'}</p>
        </div>
        <div className="card">
          <h3>Budget</h3>
          <p>${Number(event.budget || 0).toLocaleString()}</p>
        </div>
      </div>

      {event.description && (
        <div style={{ marginBottom: '2rem' }}>
          <h3>Description</h3>
          <p>{event.description}</p>
        </div>
      )}

      <div style={{ marginBottom: '2rem' }}>
        <h3>Schedule</h3>
        <p>
          <strong>Start:</strong> {event.start_date ? new Date(event.start_date).toLocaleString() : 'TBD'}
        </p>
        {event.end_date && (
          <p>
            <strong>End:</strong> {new Date(event.end_date).toLocaleString()}
          </p>
        )}
      </div>

      <div className="dashboard-grid" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <h3>Tasks</h3>
          <p>{tasks.length} tasks</p>
          <Link to={`/tasks?eventId=${id}`}>View Tasks</Link>
        </div>
        <div className="card">
          <h3>Guests</h3>
          <p>{guests.length} invited</p>
          <Link to={`/guests?eventId=${id}`}>View Guests</Link>
        </div>
        <div className="card">
          <h3>Vendors</h3>
          <p>{vendors.length} assigned</p>
        </div>
        <div className="card">
          <h3>Budget Summary</h3>
          <p>Allocated: ${totalBudget.toLocaleString()}</p>
          <p>Spent: ${totalSpent.toLocaleString()}</p>
          <p>Remaining: ${(totalBudget - totalSpent).toLocaleString()}</p>
        </div>
      </div>

      {vendors.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h3>Assigned Vendors</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Vendor</th>
                <th>Service Type</th>
                <th>Role</th>
                <th>Status</th>
                <th>Contact</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((v) => (
                <tr key={v.id}>
                  <td>{v.vendor_name}</td>
                  <td>{v.service_type}</td>
                  <td>{v.role || '-'}</td>
                  <td>
                    <span className={`status-badge status-${v.status?.toLowerCase() || 'pending'}`}>
                      {v.status || 'PENDING'}
                    </span>
                  </td>
                  <td>
                    <a href={`mailto:${v.contact_email}`}>{v.contact_email}</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {budgets.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h3>Budgets by Category</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Allocated</th>
                <th>Spent</th>
                <th>Remaining</th>
              </tr>
            </thead>
            <tbody>
              {budgets.map((budget) => (
                <tr key={budget.id}>
                  <td>{budget.category}</td>
                  <td>${Number(budget.allocated_amount || 0).toLocaleString()}</td>
                  <td>${Number(budget.spent_amount || 0).toLocaleString()}</td>
                  <td>${(Number(budget.allocated_amount || 0) - Number(budget.spent_amount || 0)).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {expenses.length > 0 && (
        <div>
          <h3>Recent Expenses</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Category</th>
              </tr>
            </thead>
            <tbody>
              {expenses.slice(0, 10).map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.description}</td>
                  <td>${Number(expense.amount || 0).toLocaleString()}</td>
                  <td>{expense.expense_date ? new Date(expense.expense_date).toLocaleDateString() : '-'}</td>
                  <td>{expense.budget_category || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default EventDetails;


