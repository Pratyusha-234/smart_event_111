import { useAuth } from '../../context/AuthContext.jsx';

const Topbar = () => {
  const { user, logout } = useAuth();
  return (
    <header className="topbar">
      <div>
        <h1>Smart Event Management</h1>
        <p>Plan, organize and collaborate with ease.</p>
      </div>
      {user && (
        <div className="user-menu">
          <span>{user.firstName || user.email}</span>
          <button type="button" onClick={logout}>
            Logout
          </button>
        </div>
      )}
    </header>
  );
};

export default Topbar;

