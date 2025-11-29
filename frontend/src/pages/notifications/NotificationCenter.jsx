import { useEffect, useState } from "react";
import { getNotifications, markRead } from "../../api/notifications.js";

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const data = await getNotifications();
      setNotifications(data);
    } catch (err) {
      console.error("Failed to load notifications:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleMark = async (id) => {
    try {
      await markRead(id);
      setNotifications((prev) =>
        prev.map((notification) =>
          notification.id === id
            ? { ...notification, is_read: 1 }
            : notification
        )
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to mark notification as read"
      );
    }
  };

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  if (loading)
    return <div className="loading-spinner">Loading notifications...</div>;

  return (
    <section>
      <header className="section-header">
        <h2>Notifications</h2>
        {unreadCount > 0 && (
          <span
            className="status-badge"
            style={{ background: "var(--primary-color)", color: "white" }}
          >
            {unreadCount} unread
          </span>
        )}
      </header>
      {notifications.length === 0 ? (
        <div className="empty-state">
          <p>No notifications</p>
        </div>
      ) : (
        <div className="card">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="notification"
              style={{
                background: notification.is_read
                  ? "transparent"
                  : "rgba(102, 126, 234, 0.05)",
                padding: "1rem",
                borderRadius: "8px",
                marginBottom: "0.5rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      margin: 0,
                      fontWeight: notification.is_read ? "normal" : "600",
                    }}
                  >
                    {notification.message}
                  </p>
                  <small style={{ color: "var(--text-secondary)" }}>
                    {new Date(notification.created_at).toLocaleString()}
                  </small>
                  {notification.type && (
                    <span
                      className="status-badge"
                      style={{ marginLeft: "0.5rem", fontSize: "0.75rem" }}
                    >
                      {notification.type}
                    </span>
                  )}
                </div>
                {!notification.is_read && (
                  <button
                    type="button"
                    onClick={() => handleMark(notification.id)}
                    className="btn btn-secondary"
                    style={{ marginLeft: "1rem", fontSize: "0.85rem" }}
                  >
                    Mark read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default NotificationCenter;
