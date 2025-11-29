import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchEvents } from "../../api/events.js";
import { fetchVendors } from "../../api/vendors.js";
import { fetchUsers } from "../../api/users.js";
import { getNotifications } from "../../api/notifications.js";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    events: 0,
    vendors: 0,
    users: 0,
    notifications: 0,
  });
  const [recentEvents, setRecentEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [events, vendors, users, notifications] = await Promise.all([
        fetchEvents(),
        fetchVendors(),
        fetchUsers(),
        getNotifications(),
      ]);
      setStats({
        events: events.length,
        vendors: vendors.length,
        users: users.length,
        notifications: notifications.filter((n) => !n.is_read).length,
      });
      setRecentEvents(events.slice(0, 5));
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return <div className="loading-spinner">Loading dashboard...</div>;

  return (
    <section>
      <h2>Admin Dashboard</h2>
      <div className="dashboard-grid" style={{ marginBottom: "2rem" }}>
        <Link
          to="/events"
          className="card"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <h3>Total Events</h3>
          <p
            style={{
              fontSize: "2rem",
              fontWeight: "700",
              color: "var(--primary-color)",
            }}
          >
            {stats.events}
          </p>
        </Link>
        <Link
          to="/vendors"
          className="card"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <h3>Vendors</h3>
          <p
            style={{
              fontSize: "2rem",
              fontWeight: "700",
              color: "var(--primary-color)",
            }}
          >
            {stats.vendors}
          </p>
        </Link>
        <div className="card">
          <h3>Total Users</h3>
          <p
            style={{
              fontSize: "2rem",
              fontWeight: "700",
              color: "var(--primary-color)",
            }}
          >
            {stats.users}
          </p>
        </div>
        <Link
          to="/notifications"
          className="card"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <h3>Unread Notifications</h3>
          <p
            style={{
              fontSize: "2rem",
              fontWeight: "700",
              color: "var(--primary-color)",
            }}
          >
            {stats.notifications}
          </p>
        </Link>
      </div>

      {recentEvents.length > 0 && (
        <div>
          <h3>Recent Events</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Start Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentEvents.map((event) => (
                <tr key={event.id}>
                  <td>
                    <Link to={`/events/${event.id}`}>{event.name}</Link>
                  </td>
                  <td>{event.type || "-"}</td>
                  <td>
                    {event.start_date
                      ? new Date(event.start_date).toLocaleDateString()
                      : "-"}
                  </td>
                  <td>
                    <span
                      className={`status-badge status-${
                        event.status?.toLowerCase() || "planned"
                      }`}
                    >
                      {event.status || "PLANNED"}
                    </span>
                  </td>
                  <td>
                    <Link
                      to={`/events/${event.id}`}
                      className="btn btn-secondary"
                      style={{ fontSize: "0.85rem" }}
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: "1rem" }}>
            <Link to="/events" className="btn btn-primary">
              View All Events
            </Link>
          </div>
        </div>
      )}
    </section>
  );
};

export default AdminDashboard;
