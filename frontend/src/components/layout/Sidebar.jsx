import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

const links = [
  { to: "/", label: "Dashboard", icon: "📊", roles: ["ADMIN"] },
  {
    to: "/organizer",
    label: "Organizer",
    icon: "🎯",
    roles: ["ADMIN", "ORGANIZER"],
  },
  { to: "/vendor", label: "Vendor", icon: "🏪", roles: ["VENDOR"] },
  { to: "/guest", label: "Guest", icon: "👤", roles: ["GUEST"] },
  { to: "/events", label: "Events", icon: "📅", roles: ["ADMIN", "ORGANIZER"] },
  { to: "/tasks", label: "Tasks", icon: "✅", roles: ["ADMIN", "ORGANIZER"] },
  {
    to: "/vendors",
    label: "Vendors",
    icon: "🏢",
    roles: ["ADMIN", "ORGANIZER"],
  },
  {
    to: "/budgets",
    label: "Budgets",
    icon: "💰",
    roles: ["ADMIN", "ORGANIZER"],
  },
  { to: "/guests", label: "Guests", icon: "👥", roles: ["ADMIN", "ORGANIZER"] },
  {
    to: "/notifications",
    label: "Notifications",
    icon: "🔔",
    roles: ["ADMIN", "ORGANIZER", "VENDOR", "GUEST"],
  },
];

const Sidebar = () => {
  const { user } = useAuth();
  if (!user) return null;

  const userLinks = links.filter((link) => link.roles.includes(user.role));

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Smart Event</h2>
        <div className="sidebar-user-badge">
          <span className="user-role-badge">{user.role}</span>
        </div>
      </div>
      <nav className="sidebar-nav">
        {userLinks.map((link) => (
          <NavLink key={link.to} to={link.to} className="nav-link">
            <span className="nav-icon">{link.icon}</span>
            <span className="nav-label">{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
