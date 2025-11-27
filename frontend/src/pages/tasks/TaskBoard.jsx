import { useEffect, useState } from 'react';
import { fetchEvents } from '../../api/events.js';
import { fetchTasks } from '../../api/tasks.js';

const columns = ['TODO', 'IN_PROGRESS', 'DONE'];

const TaskBoard = () => {
  const [selectedEvent, setSelectedEvent] = useState('');
  const [events, setEvents] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchEvents().then((data) => {
      setEvents(data);
      if (data[0]) setSelectedEvent(data[0].id);
    });
  }, []);

  useEffect(() => {
    if (!selectedEvent) return;
    fetchTasks(selectedEvent).then(setTasks);
  }, [selectedEvent]);

  return (
    <section>
      <header className="section-header">
        <h2>Tasks</h2>
        <select value={selectedEvent} onChange={(e) => setSelectedEvent(e.target.value)}>
          {events.map((event) => (
            <option key={event.id} value={event.id}>
              {event.name}
            </option>
          ))}
        </select>
      </header>
      <div className="kanban">
        {columns.map((column) => (
          <div key={column} className="kanban-column">
            <h3>{column}</h3>
            {tasks
              .filter((task) => task.status === column)
              .map((task) => (
                <div key={task.id} className="card">
                  <strong>{task.title}</strong>
                  <p>{task.description}</p>
                </div>
              ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default TaskBoard;

