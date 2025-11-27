import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const links = [
  { to: '/', label: 'Admin', roles: ['ADMIN'] },
  { to: '/organizer', label: 'Organizer', roles: ['ADMIN', 'ORGANIZER'] },
  { to: '/vendor', label: 'Vendor', roles: ['VENDOR'] },
  { to: '/guest', label: 'Guest', roles: ['GUEST'] },
  { to: '/events', label: 'Events', roles: ['ADMIN', 'ORGANIZER'] },
  { to: '/tasks', label: 'Tasks', roles: ['ADMIN', 'ORGANIZER'] },
  { to: '/vendors', label: 'Vendors', roles: ['ADMIN', 'ORGANIZER'] },
  { to: '/budgets', label: 'Budgets', roles: ['ADMIN', 'ORGANIZER'] },
  { to: '/guests', label: 'Guests', roles: ['ADMIN', 'ORGANIZER'] },
  { to: '/notifications', label: 'Notifications', roles: ['ADMIN', 'ORGANIZER', 'VENDOR', 'GUEST'] },
];

const Sidebar = () => {
  const { user } = useAuth();
  if (!user) return null;
  return (
    <aside className="sidebar">
      <h2>Smart Event</h2>
      <nav>
        {links
          .filter((link) => link.roles.includes(user.role))
          .map((link) => (
            <NavLink key={link.to} to={link.to}>
              {link.label}
            </NavLink>
          ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

