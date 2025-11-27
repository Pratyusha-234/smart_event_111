import { useEffect, useState } from 'react';
import { fetchEvents } from '../../api/events.js';
import { fetchGuests } from '../../api/guests.js';

const GuestList = () => {
  const [eventId, setEventId] = useState('');
  const [events, setEvents] = useState([]);
  const [guests, setGuests] = useState([]);

  useEffect(() => {
    fetchEvents().then((data) => {
      setEvents(data);
      if (data[0]) setEventId(data[0].id);
    });
  }, []);

  useEffect(() => {
    if (!eventId) return;
    fetchGuests(eventId).then(setGuests);
  }, [eventId]);

  return (
    <section>
      <header className="section-header">
        <h2>Guests</h2>
        <select value={eventId} onChange={(e) => setEventId(e.target.value)}>
          {events.map((event) => (
            <option key={event.id} value={event.id}>
              {event.name}
            </option>
          ))}
        </select>
      </header>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>RSVP</th>
          </tr>
        </thead>
        <tbody>
          {guests.map((guest) => (
            <tr key={guest.id}>
              <td>{guest.name}</td>
              <td>{guest.email}</td>
              <td>{guest.phone}</td>
              <td>{guest.rsvp_status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default GuestList;

