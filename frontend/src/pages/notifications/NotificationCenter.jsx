import { useEffect, useState } from 'react';
import { getNotifications, markRead } from '../../api/notifications.js';

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    getNotifications().then(setNotifications);
  }, []);

  const handleMark = async (id) => {
    await markRead(id);
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id ? { ...notification, is_read: 1 } : notification
      )
    );
  };

  return (
    <section>
      <h2>Notifications</h2>
      <div className="card">
        {notifications.map((notification) => (
          <div key={notification.id} className="notification">
            <p>{notification.message}</p>
            <small>{new Date(notification.created_at).toLocaleString()}</small>
            {!notification.is_read && (
              <button type="button" onClick={() => handleMark(notification.id)}>
                Mark read
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default NotificationCenter;

