import { useEffect, useState } from 'react';
import { fetchEvents } from '../../api/events.js';

const GuestDashboard = () => {
  const [invitations, setInvitations] = useState([]);

  useEffect(() => {
    const load = async () => {
      const events = await fetchEvents();
      setInvitations(events.slice(0, 3));
    };
    load();
  }, []);

  return (
    <section>
      <h2>Your Invitations</h2>
      <div className="card">
        <ul>
          {invitations.map((event) => (
            <li key={event.id}>
              {event.name} — {event.location}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default GuestDashboard;

