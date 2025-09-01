import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import { isLoggedIn } from "./api/auth";
import AdminDashboard from "./pages/AdminDashboard"; // admin dashboard
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to={isLoggedIn() ? "/dashboard" : "/login"} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={isLoggedIn() ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/admin" element={<AdminDashboard />} /> {/* admin dashboard */}

      </Routes>
    </Router>
  );
}
