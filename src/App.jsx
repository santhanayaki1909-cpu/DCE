import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Inventory from "./pages/Inventory";
import MenuPlanning from "./pages/MenuPlanning";
import Alerts from "./pages/Alerts";
import Reports from "./pages/Reports";
import "./App.css";

// ================= Protected Route =================
const ProtectedRoute = ({ children }) => {
  // Temporarily bypass login for testing
  // const user = localStorage.getItem("user");
  // if (!user) return <Navigate to="/" replace />;
  return children;
};

// ================= Layout =================
const Layout = ({ children }) => {
  // const userData = JSON.parse(localStorage.getItem("user"));
  const userData = { name: "Test User", role: "Admin" }; // Temporary for testing
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-layout">

      {/* ===== MOBILE HEADER ===== */}
      <div className="mobile-header">
        <button className="hamburger-btn" onClick={() => setSidebarOpen(true)}>
          ☰
        </button>
        <span className="mobile-title">Smart Mess Dashboard</span>
      </div>

      {/* ===== SIDEBAR ===== */}
      <div className={`sidebar-wrapper ${sidebarOpen ? "open" : ""}`}>
        <Sidebar
          userName={userData?.name}
          userRole={userData?.role}
          onClose={() => setSidebarOpen(false)}
        />
      </div>

      {/* ===== OVERLAY (MOBILE) ===== */}
      {sidebarOpen && <div className="mobile-overlay" onClick={() => setSidebarOpen(false)}></div>}

      {/* ===== MAIN CONTENT ===== */}
      <div className="app-content">
        <div className="main-content-container">
          {children}
        </div>
      </div>

    </div>
  );
};

// ================= App =================
function App() {
  // const isLoggedIn = !!localStorage.getItem("user");
  const isLoggedIn = true; // Temporary for testing

  return (
    <Router>
      <Routes>

        <Route
          path="/"
          element={isLoggedIn ? <Navigate to="/home" replace /> : <Login />}
        />

        <Route path="/home" element={
          <ProtectedRoute><Layout><Home /></Layout></ProtectedRoute>
        } />

        <Route path="/inventory" element={
          <ProtectedRoute><Layout><Inventory /></Layout></ProtectedRoute>
        } />

        <Route path="/menu-planning" element={
          <ProtectedRoute><Layout><MenuPlanning /></Layout></ProtectedRoute>
        } />

        <Route path="/alerts" element={
          <ProtectedRoute><Layout><Alerts /></Layout></ProtectedRoute>
        } />

        <Route path="/reports" element={
          <ProtectedRoute><Layout><Reports /></Layout></ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to={isLoggedIn ? "/home" : "/"} replace />} />

      </Routes>
    </Router>
  );
}

export default App;
