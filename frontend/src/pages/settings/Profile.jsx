import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import client from '../../api/client.js';

const Profile = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    phone: user?.phone || '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await client.patch('/users/me', form);
    setMessage('Profile updated');
  };

  return (
    <section>
      <h2>Profile</h2>
      {message && <p>{message}</p>}
      <form className="grid-form" onSubmit={handleSubmit}>
        <label>
          First name
          <input name="firstName" value={form.firstName} onChange={handleChange} />
        </label>
        <label>
          Last name
          <input name="lastName" value={form.lastName} onChange={handleChange} />
        </label>
        <label>
          Phone
          <input name="phone" value={form.phone} onChange={handleChange} />
        </label>
        <button type="submit">Save</button>
      </form>
    </section>
  );
};

export default Profile;

