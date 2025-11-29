import { Link } from "react-router-dom";

const AuthHeader = () => {
  return (
    <header className="auth-header">
      <div className="auth-header-content">
        <Link to="/" className="auth-logo">
          <h1>Smart Event</h1>
          <span className="auth-tagline">Event Management System</span>
        </Link>
        <nav className="auth-nav">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </div>
    </header>
  );
};

export default AuthHeader;

