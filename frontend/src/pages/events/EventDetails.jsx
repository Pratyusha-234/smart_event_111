import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchEvent } from '../../api/events.js';
import { fetchTasks } from '../../api/tasks.js';
import { fetchGuests } from '../../api/guests.js';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [guests, setGuests] = useState([]);

  useEffect(() => {
    fetchEvent(id).then(setEvent);
    fetchTasks(id).then(setTasks);
    fetchGuests(id).then(setGuests);
  }, [id]);

  if (!event) return <p>Loading event...</p>;

  return (
    <section>
      <h2>{event.name}</h2>
      <p>{event.description}</p>
      <div className="dashboard-grid">
        <div className="card">
          <h3>Schedule</h3>
          <p>
            {new Date(event.start_date).toLocaleString()} —{' '}
            {event.end_date ? new Date(event.end_date).toLocaleString() : 'TBD'}
          </p>
        </div>
        <div className="card">
          <h3>Tasks</h3>
          <ul>
            {tasks.map((task) => (
              <li key={task.id}>{task.title}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>Guests</h3>
          <p>{guests.length} invited</p>
        </div>
      </div>
    </section>
  );
};

export default EventDetails;

