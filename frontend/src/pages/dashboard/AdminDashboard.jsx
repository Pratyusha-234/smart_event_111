import { useEffect, useState } from 'react';
import { fetchEvents } from '../../api/events.js';
import { fetchVendors } from '../../api/vendors.js';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ events: 0, vendors: 0 });

  useEffect(() => {
    const load = async () => {
      const [events, vendors] = await Promise.all([fetchEvents(), fetchVendors()]);
      setStats({ events: events.length, vendors: vendors.length });
    };
    load();
  }, []);

  return (
    <section>
      <h2>Admin Overview</h2>
      <div className="dashboard-grid">
        <div className="card">
          <h3>Total Events</h3>
          <p>{stats.events}</p>
        </div>
        <div className="card">
          <h3>Vendors</h3>
          <p>{stats.vendors}</p>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;

