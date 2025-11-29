import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Smart Event Management</h3>
          <p>Plan, organize and collaborate with ease. Your all-in-one event management solution.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/events">Events</Link></li>
            <li><Link to="/tasks">Tasks</Link></li>
            <li><Link to="/notifications">Notifications</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Resources</h4>
          <ul>
            <li><Link to="/settings/profile">Profile</Link></li>
            <li><a href="#help">Help Center</a></li>
            <li><a href="#support">Support</a></li>
            <li><a href="#docs">Documentation</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@smartevent.com</p>
          <p>Phone: +1 (555) 123-4567</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} Smart Event Management. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

