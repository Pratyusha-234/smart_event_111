import { useEffect, useState } from "react";
import { fetchEvents } from "../../api/events.js";
import {
  fetchGuests,
  createGuest,
  updateGuest,
  deleteGuest,
} from "../../api/guests.js";
import { useAuth } from "../../context/AuthContext.jsx";

const GuestList = () => {
  const { user } = useAuth();
  const [eventId, setEventId] = useState("");
  const [events, setEvents] = useState([]);
  const [guests, setGuests] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingGuest, setEditingGuest] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    rsvpStatus: "PENDING",
  });

  useEffect(() => {
    loadEvents();
  }, []);

  useEffect(() => {
    if (eventId) loadGuests();
  }, [eventId]);

  const loadEvents = async () => {
    try {
      const data = await fetchEvents();
      setEvents(data);
      if (data[0]) setEventId(data[0].id);
    } catch (err) {
      console.error("Failed to load events:", err);
    }
  };

  const loadGuests = async () => {
    try {
      const data = await fetchGuests(eventId);
      setGuests(data);
    } catch (err) {
      console.error("Failed to load guests:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingGuest) {
        await updateGuest(editingGuest.id, form);
      } else {
        await createGuest({ ...form, eventId });
      }
      setShowForm(false);
      setEditingGuest(null);
      setForm({ name: "", email: "", phone: "", rsvpStatus: "PENDING" });
      loadGuests();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save guest");
    }
  };

  const handleEdit = (guest) => {
    setEditingGuest(guest);
    setForm({
      name: guest.name || "",
      email: guest.email || "",
      phone: guest.phone || "",
      rsvpStatus: guest.rsvp_status || "PENDING",
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to remove this guest?")) return;
    try {
      await deleteGuest(id);
      loadGuests();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete guest");
    }
  };

  const canEdit = user?.role === "ADMIN" || user?.role === "ORGANIZER";

  return (
    <section>
      <header className="section-header">
        <h2>Guests</h2>
        <div>
          <select
            value={eventId}
            onChange={(e) => setEventId(e.target.value)}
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
              onClick={() => {
                setShowForm(!showForm);
                setEditingGuest(null);
                setForm({
                  name: "",
                  email: "",
                  phone: "",
                  rsvpStatus: "PENDING",
                });
              }}
              className="btn btn-primary"
            >
              {showForm ? "Cancel" : "Add Guest"}
            </button>
          )}
        </div>
      </header>

      {showForm && canEdit && (
        <form
          onSubmit={handleSubmit}
          className="grid-form"
          style={{
            marginBottom: "2rem",
            background: "white",
            padding: "1.5rem",
            borderRadius: "8px",
          }}
        >
          <h3>{editingGuest ? "Edit Guest" : "Add Guest"}</h3>
          <label>
            Name
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </label>
          <label>
            Phone
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </label>
          <label>
            RSVP Status
            <select
              value={form.rsvpStatus}
              onChange={(e) => setForm({ ...form, rsvpStatus: e.target.value })}
            >
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="DECLINED">Declined</option>
            </select>
          </label>
          <div className="full">
            <button type="submit" className="btn btn-primary">
              {editingGuest ? "Update Guest" : "Add Guest"}
            </button>
          </div>
        </form>
      )}

      {guests.length === 0 ? (
        <div className="empty-state">
          <p>
            No guests found for this event. {canEdit && "Add your first guest"}
          </p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>RSVP Status</th>
              {canEdit && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {guests.map((guest) => (
              <tr key={guest.id}>
                <td>{guest.name}</td>
                <td>
                  <a href={`mailto:${guest.email}`}>{guest.email}</a>
                </td>
                <td>
                  <a href={`tel:${guest.phone}`}>{guest.phone}</a>
                </td>
                <td>
                  <span
                    className={`status-badge status-${
                      guest.rsvp_status?.toLowerCase() || "pending"
                    }`}
                  >
                    {guest.rsvp_status || "PENDING"}
                  </span>
                </td>
                {canEdit && (
                  <td>
                    <button
                      onClick={() => handleEdit(guest)}
                      className="btn btn-secondary"
                      style={{ marginRight: "0.5rem", fontSize: "0.85rem" }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(guest.id)}
                      className="btn"
                      style={{
                        background: "var(--error)",
                        color: "white",
                        fontSize: "0.85rem",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
};

export default GuestList;
