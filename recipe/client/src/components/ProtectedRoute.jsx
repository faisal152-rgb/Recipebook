import { useAuth } from '../context/AuthContext';
import { useLocation } from 'wouter';
import { useEffect } from 'react';

export function ProtectedRoute({ component: Component, ...props }) {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isAuthenticated()) {
      setLocation('/auth');
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated()) {
    return null;
  }

  return <Component {...props} />;
}

export default ProtectedRoute;
