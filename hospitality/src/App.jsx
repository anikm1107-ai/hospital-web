// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminRoute from "./components/AdminRoute";
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
// patient dashboard
import PatientDashboard from './pages/patient/PatientDashboard';
import DoctorServices from './pages/patient/DoctorServices';
import DiagnosticsServices from './pages/patient/DiagnosticsServices';
import PharmacyServices from './pages/patient/PharmacyServices';
import DoctorDashboard from './pages/doctor/DoctorDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        
        {/* Admin Routes - No Database Required */}
        <Route path="/admin-login" element={<AdminLoginPage />} />
        <Route 
          path="/admin-dashboard" 
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          } 
        />
        
        {/* Patient Dashboard Routes */}
        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="/patient/doctor" element={<DoctorServices />} />
        <Route path="/patient/diagnostics" element={<DiagnosticsServices />} />
        <Route path="/patient/pharmacy" element={<PharmacyServices />} />

        {/* Doctor Dashboard Route */}
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;