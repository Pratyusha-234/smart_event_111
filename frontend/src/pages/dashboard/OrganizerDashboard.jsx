import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchEvents } from '../../api/events.js';
import { fetchTasks } from '../../api/tasks.js';
import { fetchGuests } from '../../api/guests.js';
import { fetchBudgets } from '../../api/budgets.js';

const OrganizerDashboard = () => {
  const [events, setEvents] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    totalEvents: 0,
    pendingTasks: 0,
    totalGuests: 0,
    totalBudget: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const eventsData = await fetchEvents();
      setEvents(eventsData.slice(0, 5));

      let pendingTasks = 0;
      let totalGuests = 0;
      let totalBudget = 0;

      for (const event of eventsData.slice(0, 3)) {
        try {
          const [tasksData, guestsData, budgetsData] = await Promise.all([
            fetchTasks(event.id),
            fetchGuests(event.id),
            fetchBudgets(event.id),
          ]);
          pendingTasks += tasksData.filter((t) => t.status !== 'DONE').length;
          totalGuests += guestsData.length;
          totalBudget += budgetsData.reduce((sum, b) => sum + Number(b.allocated_amount || 0), 0);
        } catch (err) {
          console.error(`Failed to load data for event ${event.id}:`, err);
        }
      }

      if (eventsData[0]) {
        const eventTasks = await fetchTasks(eventsData[0].id);
        setTasks(eventTasks.slice(0, 5));
      }

      setStats({
        totalEvents: eventsData.length,
        pendingTasks,
        totalGuests,
        totalBudget,
      });
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading-spinner">Loading dashboard...</div>;

  return (
    <section>
      <h2>Organizer Dashboard</h2>
      <div className="dashboard-grid" style={{ marginBottom: '2rem' }}>
        <Link to="/events" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3>My Events</h3>
          <p style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--primary-color)' }}>
            {stats.totalEvents}
          </p>
        </Link>
        <Link to="/tasks" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3>Pending Tasks</h3>
          <p style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--warning)' }}>
            {stats.pendingTasks}
          </p>
        </Link>
        <Link to="/guests" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3>Total Guests</h3>
          <p style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--primary-color)' }}>
            {stats.totalGuests}
          </p>
        </Link>
        <Link to="/budgets" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3>Total Budget</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary-color)' }}>
            ${stats.totalBudget.toLocaleString()}
          </p>
        </Link>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h3>Upcoming Events</h3>
          {events.length === 0 ? (
            <p>No events</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {events.map((event) => (
                <li key={event.id} style={{ marginBottom: '0.75rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
                  <Link to={`/events/${event.id}`} style={{ textDecoration: 'none', color: 'var(--primary-color)' }}>
                    <strong>{event.name}</strong>
                  </Link>
                  <br />
                  <small style={{ color: 'var(--text-secondary)' }}>
                    {event.start_date
                      ? new Date(event.start_date).toLocaleDateString()
                      : 'TBD'}
                  </small>
                </li>
              ))}
            </ul>
          )}
          <Link to="/events" className="btn btn-secondary" style={{ marginTop: '1rem' }}>
            View All Events
          </Link>
        </div>
        <div className="card">
          <h3>Recent Tasks</h3>
          {tasks.length === 0 ? (
            <p>No tasks</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {tasks.map((task) => (
                <li key={task.id} style={{ marginBottom: '0.75rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
                  <strong>{task.title}</strong>
                  <br />
                  <span className={`status-badge status-${task.status?.toLowerCase() || 'todo'}`} style={{ fontSize: '0.75rem' }}>
                    {task.status || 'TODO'}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <Link to="/tasks" className="btn btn-secondary" style={{ marginTop: '1rem' }}>
            View All Tasks
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OrganizerDashboard;

