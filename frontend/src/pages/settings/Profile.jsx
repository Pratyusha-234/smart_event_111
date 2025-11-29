import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { updateProfile, getProfile } from "../../api/users.js";

const Profile = () => {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    phone: user?.phone || "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const profile = await getProfile();
      setForm({
        firstName: profile.firstName || user?.firstName || "",
        lastName: profile.lastName || user?.lastName || "",
        phone: profile.phone || user?.phone || "",
      });
    } catch (err) {
      console.error("Failed to load profile:", err);
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      await updateProfile(form);
      setMessage("Profile updated successfully");
      // Update user context
      if (setUser) {
        setUser({ ...user, ...form });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
    }
  };

  return (
    <section>
      <h2>Profile</h2>
      {message && <div className="success">{message}</div>}
      {error && <div className="error">{error}</div>}
      <div style={{ marginBottom: "1.5rem" }}>
        <p>
          <strong>Email:</strong> {user?.email}
        </p>
        <p>
          <strong>Role:</strong> {user?.role}
        </p>
      </div>
      <form className="grid-form" onSubmit={handleSubmit}>
        <label>
          First name
          <input
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
          />
        </label>
        <label>
          Last name
          <input
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
          />
        </label>
        <label>
          Phone
          <input name="phone" value={form.phone} onChange={handleChange} />
        </label>
        <div className="full">
          <button type="submit" className="btn btn-primary">
            Save Changes
          </button>
        </div>
      </form>
    </section>
  );
};

export default Profile;
