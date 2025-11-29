import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchEvents, deleteEvent } from '../../api/events.js';
import { useAuth } from '../../context/AuthContext.jsx';

const EventList = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const data = await fetchEvents();
      setEvents(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.preventDefault();
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    
    try {
      await deleteEvent(id);
      setEvents(events.filter((e) => e.id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete event');
    }
  };

  const canEdit = user?.role === 'ADMIN' || user?.role === 'ORGANIZER';
  const canDelete = user?.role === 'ADMIN';

  if (loading) return <div className="loading-spinner">Loading events...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <section>
      <header className="section-header">
        <h2>Events</h2>
        {canEdit && <Link to="/events/new" className="btn btn-primary">New Event</Link>}
      </header>
      {events.length === 0 ? (
        <div className="empty-state">
          <p>No events found. {canEdit && <Link to="/events/new">Create your first event</Link>}</p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Location</th>
              <th>Start Date</th>
              <th>Status</th>
              <th>Budget</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id}>
                <td>
                  <Link to={`/events/${event.id}`}>{event.name}</Link>
                </td>
                <td>{event.type || '-'}</td>
                <td>{event.location || '-'}</td>
                <td>
                  {event.start_date
                    ? new Date(event.start_date).toLocaleDateString()
                    : '-'}
                </td>
                <td>
                  <span className={`status-badge status-${event.status?.toLowerCase() || 'planned'}`}>
                    {event.status || 'PLANNED'}
                  </span>
                </td>
                <td>${event.budget ? Number(event.budget).toLocaleString() : '0'}</td>
                <td>
                  <Link to={`/events/${event.id}`} className="btn btn-secondary" style={{ marginRight: '0.5rem' }}>
                    View
                  </Link>
                  {canEdit && (
                    <button
                      onClick={() => navigate(`/events/${event.id}/edit`)}
                      className="btn btn-secondary"
                      style={{ marginRight: '0.5rem' }}
                    >
                      Edit
                    </button>
                  )}
                  {canDelete && (
                    <button
                      onClick={(e) => handleDelete(event.id, e)}
                      className="btn"
                      style={{ background: 'var(--error)', color: 'white' }}
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
};

export default EventList;

