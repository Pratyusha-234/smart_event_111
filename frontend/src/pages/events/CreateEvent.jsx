import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEvent } from '../../api/events.js';

const CreateEvent = () => {
  const [form, setForm] = useState({
    name: '',
    type: '',
    location: '',
    startDate: '',
    endDate: '',
    description: '',
    budget: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await createEvent(form);
      navigate('/events');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save event');
    }
  };

  return (
    <section>
      <h2>Create Event</h2>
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
          <input name="startDate" type="datetime-local" value={form.startDate} onChange={handleChange} required />
        </label>
        <label>
          End date
          <input name="endDate" type="datetime-local" value={form.endDate} onChange={handleChange} />
        </label>
        <label>
          Budget
          <input name="budget" type="number" value={form.budget} onChange={handleChange} />
        </label>
        <label className="full">
          Description
          <textarea name="description" value={form.description} onChange={handleChange} />
        </label>
        <button type="submit">Save</button>
      </form>
    </section>
  );
};

export default CreateEvent;

