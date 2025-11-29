import { Link } from "react-router-dom";

const AuthFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="auth-footer">
      <div className="auth-footer-content">
        <div className="auth-footer-section">
          <h3>Smart Event Management</h3>
          <p>Plan, organize and collaborate with ease. Your all-in-one event management solution.</p>
        </div>
        <div className="auth-footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/forgot-password">Forgot Password</Link></li>
          </ul>
        </div>
        <div className="auth-footer-section">
          <h4>Resources</h4>
          <ul>
            <li><a href="#help">Help Center</a></li>
            <li><a href="#support">Support</a></li>
            <li><a href="#docs">Documentation</a></li>
          </ul>
        </div>
        <div className="auth-footer-section">
          <h4>Contact</h4>
          <p>Email: support@smartevent.com</p>
          <p>Phone: +1 (555) 123-4567</p>
        </div>
      </div>
      <div className="auth-footer-bottom">
        <p>&copy; {currentYear} Smart Event Management. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default AuthFooter;

