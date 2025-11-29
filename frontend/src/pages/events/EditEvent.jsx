import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchEvent, updateEvent } from '../../api/events.js';
import { useAuth } from '../../context/AuthContext.jsx';

const EditEvent = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    type: '',
    location: '',
    startDate: '',
    endDate: '',
    description: '',
    budget: '',
    status: 'PLANNED',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvent();
  }, [id]);

  const loadEvent = async () => {
    try {
      const event = await fetchEvent(id);
      setForm({
        name: event.name || '',
        type: event.type || '',
        location: event.location || '',
        startDate: event.start_date ? new Date(event.start_date).toISOString().slice(0, 16) : '',
        endDate: event.end_date ? new Date(event.end_date).toISOString().slice(0, 16) : '',
        description: event.description || '',
        budget: event.budget || '',
        status: event.status || 'PLANNED',
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load event');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = {
        ...form,
        start_date: form.startDate ? new Date(form.startDate).toISOString() : null,
        end_date: form.endDate ? new Date(form.endDate).toISOString() : null,
      };
      delete payload.startDate;
      delete payload.endDate;
      await updateEvent(id, payload);
      navigate(`/events/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update event');
    }
  };

  if (loading) return <div className="loading-spinner">Loading...</div>;
  if (user?.role !== 'ADMIN' && user?.role !== 'ORGANIZER') {
    return <div className="error">You don't have permission to edit events.</div>;
  }

  return (
    <section>
      <header className="section-header">
        <h2>Edit Event</h2>
        <button onClick={() => navigate(`/events/${id}`)} className="btn btn-secondary">
          Cancel
        </button>
      </header>
      {error && <p className="error">{error}</p>}
      <form className="grid-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Type
          <input name="type" value={form.type} onChange={handleChange} />
        </label>
        <label>
          Location
          <input name="location" value={form.location} onChange={handleChange} />
        </label>
        <label>
          Start date
          <input name="startDate" type="datetime-local" value={form.startDate} onChange={handleChange} />
        </label>
        <label>
          End date
          <input name="endDate" type="datetime-local" value={form.endDate} onChange={handleChange} />
        </label>
        <label>
          Budget
          <input name="budget" type="number" value={form.budget} onChange={handleChange} />
        </label>
        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="PLANNED">Planned</option>
            <option value="ONGOING">Ongoing</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </label>
        <label className="full">
          Description
          <textarea name="description" value={form.description} onChange={handleChange} rows="4" />
        </label>
        <div className="full">
          <button type="submit" className="btn btn-primary">Update Event</button>
        </div>
      </form>
    </section>
  );
};

export default EditEvent;

