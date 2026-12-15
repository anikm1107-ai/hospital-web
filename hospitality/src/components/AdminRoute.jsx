import React from "react";
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  // Check if admin is logged in
  const adminToken = localStorage.getItem("adminToken");
  const adminData = localStorage.getItem("adminData");
  
  if (!adminToken || !adminData) {
    // Redirect to admin login page
    return <Navigate to="/admin-login" replace />;
  }
  
  // Optional: Verify token with backend
  // You can add token verification here
  
  return children;
};

export default AdminRoute;