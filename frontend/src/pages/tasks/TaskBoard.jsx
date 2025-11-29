import { useEffect, useState } from "react";
import { fetchEvents } from "../../api/events.js";
import {
  fetchTasks,
  updateTask,
  deleteTask,
  createTask,
} from "../../api/tasks.js";
import { useAuth } from "../../context/AuthContext.jsx";

const columns = ["TODO", "IN_PROGRESS", "DONE"];

const TaskBoard = () => {
  const { user } = useAuth();
  const [selectedEvent, setSelectedEvent] = useState("");
  const [events, setEvents] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    priority: "MEDIUM",
    status: "TODO",
    dueDate: "",
  });

  useEffect(() => {
    loadEvents();
  }, []);

  useEffect(() => {
    if (selectedEvent) loadTasks();
  }, [selectedEvent]);

  const loadEvents = async () => {
    try {
      const data = await fetchEvents();
      setEvents(data);
      if (data[0]) setSelectedEvent(data[0].id);
    } catch (err) {
      console.error("Failed to load events:", err);
    }
  };

  const loadTasks = async () => {
    try {
      const data = await fetchTasks(selectedEvent);
      setTasks(data);
    } catch (err) {
      console.error("Failed to load tasks:", err);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await updateTask(taskId, { status: newStatus });
      loadTasks();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleDelete = async (taskId) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(taskId);
      loadTasks();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete task");
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await createTask({
        ...newTask,
        eventId: selectedEvent,
        dueDate: newTask.dueDate || null,
      });
      setShowCreateForm(false);
      setNewTask({
        title: "",
        description: "",
        priority: "MEDIUM",
        status: "TODO",
        dueDate: "",
      });
      loadTasks();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create task");
    }
  };

  const canEdit = user?.role === "ADMIN" || user?.role === "ORGANIZER";

  return (
    <section>
      <header className="section-header">
        <h2>Tasks</h2>
        <div>
          <select
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
            style={{ marginRight: "1rem", padding: "0.5rem" }}
          >
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.name}
              </option>
            ))}
          </select>
          {canEdit && (
            <button
              onClick={() => setShowCreateForm(!showCreateForm)}
              className="btn btn-primary"
            >
              {showCreateForm ? "Cancel" : "New Task"}
            </button>
          )}
        </div>
      </header>

      {showCreateForm && canEdit && (
        <form
          onSubmit={handleCreateTask}
          className="grid-form"
          style={{
            marginBottom: "2rem",
            background: "white",
            padding: "1.5rem",
            borderRadius: "8px",
          }}
        >
          <label>
            Title
            <input
              value={newTask.title}
              onChange={(e) =>
                setNewTask({ ...newTask, title: e.target.value })
              }
              required
            />
          </label>
          <label>
            Priority
            <select
              value={newTask.priority}
              onChange={(e) =>
                setNewTask({ ...newTask, priority: e.target.value })
              }
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
          </label>
          <label>
            Due Date
            <input
              type="datetime-local"
              value={newTask.dueDate}
              onChange={(e) =>
                setNewTask({ ...newTask, dueDate: e.target.value })
              }
            />
          </label>
          <label className="full">
            Description
            <textarea
              value={newTask.description}
              onChange={(e) =>
                setNewTask({ ...newTask, description: e.target.value })
              }
              rows="3"
            />
          </label>
          <div className="full">
            <button type="submit" className="btn btn-primary">
              Create Task
            </button>
          </div>
        </form>
      )}

      <div className="kanban">
        {columns.map((column) => (
          <div key={column} className="kanban-column">
            <h3>{column.replace("_", " ")}</h3>
            {tasks
              .filter((task) => task.status === column)
              .map((task) => (
                <div key={task.id} className="card">
                  <strong>{task.title}</strong>
                  {task.description && (
                    <p style={{ fontSize: "0.9rem", margin: "0.5rem 0" }}>
                      {task.description}
                    </p>
                  )}
                  {task.due_date && (
                    <p
                      style={{
                        fontSize: "0.8rem",
                        color: "var(--text-secondary)",
                      }}
                    >
                      Due: {new Date(task.due_date).toLocaleDateString()}
                    </p>
                  )}
                  <div
                    style={{
                      marginTop: "0.5rem",
                      display: "flex",
                      gap: "0.5rem",
                      flexWrap: "wrap",
                    }}
                  >
                    {canEdit && (
                      <>
                        {columns.map(
                          (status) =>
                            status !== column && (
                              <button
                                key={status}
                                onClick={() =>
                                  handleStatusChange(task.id, status)
                                }
                                className="btn btn-secondary"
                                style={{
                                  fontSize: "0.75rem",
                                  padding: "0.25rem 0.5rem",
                                }}
                              >
                                Move to {status.replace("_", " ")}
                              </button>
                            )
                        )}
                        <button
                          onClick={() => handleDelete(task.id)}
                          className="btn"
                          style={{
                            background: "var(--error)",
                            color: "white",
                            fontSize: "0.75rem",
                            padding: "0.25rem 0.5rem",
                          }}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default TaskBoard;
