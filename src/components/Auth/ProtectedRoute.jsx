import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to user's appropriate dashboard
    const roleRoutes = {
      trainee: '/trainee',
      trainer: '/trainer',
      technician: '/technician',
      admin: '/admin'
    };
    return <Navigate to={roleRoutes[user.role]} replace />;
  }

  return children;
};

export default ProtectedRoute;
