import { useEffect, useState } from 'react';
import { fetchEvents } from '../../api/events.js';

const VendorDashboard = () => {
  const [assigned, setAssigned] = useState([]);

  useEffect(() => {
    const load = async () => {
      const data = await fetchEvents();
      setAssigned(data.filter((event) => event.status !== 'COMPLETED').slice(0, 5));
    };
    load();
  }, []);

  return (
    <section>
      <h2>Vendor Assignments</h2>
      <div className="card">
        <p>Events requiring your services:</p>
        <ul>
          {assigned.map((event) => (
            <li key={event.id}>{event.name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default VendorDashboard;

