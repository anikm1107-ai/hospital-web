import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Load admin data
    const adminData = localStorage.getItem("adminData");
    if (adminData) {
      setAdmin(JSON.parse(adminData));
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    navigate("/admin-login");
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="admin-dashboard">
      <nav className="admin-navbar">
        <div className="nav-brand">
          <h2>🏥 Hospital Admin Panel</h2>
        </div>
        <div className="nav-user">
          <span>👋 Welcome, {admin?.name || "Admin"}</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <h1>Admin Dashboard</h1>
        
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👨‍⚕️</div>
            <div className="stat-info">
              <h3>Total Doctors</h3>
              <p className="stat-number">15</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">👩‍⚕️</div>
            <div className="stat-info">
              <h3>Total Patients</h3>
              <p className="stat-number">128</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-info">
              <h3>Today's Appointments</h3>
              <p className="stat-number">24</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-info">
              <h3>Revenue Today</h3>
              <p className="stat-number">$5,240</p>
            </div>
          </div>
        </div>

        <div className="admin-info-card">
          <h3>Admin Information</h3>
          <p><strong>Email:</strong> {admin?.email}</p>
          <p><strong>Role:</strong> {admin?.role}</p>
          <p><strong>Access Level:</strong> Full System Access</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;