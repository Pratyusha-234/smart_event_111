import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const RoleGuard = ({ children, allowed }) => {
  const location = useLocation();
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) return <p>Loading profile...</p>;
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (allowed && !allowed.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
};

export default RoleGuard;

