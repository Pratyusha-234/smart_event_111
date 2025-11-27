import { useEffect, useState } from 'react';
import { fetchEvents } from '../../api/events.js';
import { fetchTasks } from '../../api/tasks.js';

const OrganizerDashboard = () => {
  const [events, setEvents] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const load = async () => {
      const data = await fetchEvents();
      setEvents(data.slice(0, 5));
      if (data[0]) {
        const eventTasks = await fetchTasks(data[0].id);
        setTasks(eventTasks.slice(0, 5));
      }
    };
    load();
  }, []);

  return (
    <section>
      <h2>Organizer Dashboard</h2>
      <div className="dashboard-grid">
        <div className="card">
          <h3>Upcoming Events</h3>
          <ul>
            {events.map((event) => (
              <li key={event.id}>
                {event.name} — {new Date(event.start_date).toLocaleDateString()}
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>Top Tasks</h3>
          <ul>
            {tasks.map((task) => (
              <li key={task.id}>
                {task.title} — {task.status}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default OrganizerDashboard;

