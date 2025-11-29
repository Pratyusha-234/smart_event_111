import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

const Topbar = () => {
  const { user, logout } = useAuth();
  return (
    <header className="topbar">
      <div className="topbar-brand">
        <h1>Smart Event</h1>
        <span className="topbar-tagline">Event Management System</span>
      </div>
      {user && (
        <div className="user-menu">
          <div className="user-info">
            <span className="user-name">{user.firstName || user.email}</span>
            <span className="user-role">{user.role}</span>
          </div>
          <Link to="/settings/profile" className="profile-link">
            Profile
          </Link>
          <button type="button" onClick={logout} className="logout-btn">
            Logout
          </button>
        </div>
      )}
    </header>
  );
};

export default Topbar;
