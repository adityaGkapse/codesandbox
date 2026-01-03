// Components/Auth/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user'));

  if (!user) {
    // User not logged in, redirect to login
    return <Navigate to="/login" replace />;
  }

  return children; // Allow access
};

export default ProtectedRoute;
