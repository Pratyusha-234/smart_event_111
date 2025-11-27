import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchEvents } from '../../api/events.js';

const EventList = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents().then(setEvents);
  }, []);

  return (
    <section>
      <header className="section-header">
        <h2>Events</h2>
        <Link to="/events/new">New Event</Link>
      </header>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Status</th>
            <th>Budget</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event.id}>
              <td>
                <Link to={`/events/${event.id}`}>{event.name}</Link>
              </td>
              <td>{event.type}</td>
              <td>{event.status}</td>
              <td>{event.budget}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default EventList;

