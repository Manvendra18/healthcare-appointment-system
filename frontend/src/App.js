import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import BookAppointment from "./pages/BookAppointment";
import DoctorDetails from "./pages/DoctorDetails";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    if (loggedInUser) setUser(loggedInUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    window.location.href = "/";
  };

  const displayName = user?.name || user?.email?.split("@")[0] || "User";
  const avatarLetter = displayName.charAt(0).toUpperCase();

  return (
    <div className={darkMode ? "dark" : "light"}>
      <Router>
        <nav className="navbar">
          <NavLink to="/" style={{ textDecoration: "none" }}>
            <h2 style={{ margin: 0, color: "#007bff" }}>🏥 HealthCare</h2>
          </NavLink>

          <div className="nav-links">
            <NavLink to="/" className="nav-link">Home</NavLink>

            {!user ? (
              <>
                <NavLink to="/login" className="nav-link">Login</NavLink>
                <NavLink to="/signup" className="nav-link">Signup</NavLink>
              </>
            ) : (
              <>
                <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
                <NavLink to="/dashboard" className="nav-link">
                  <div className="nav-user-box">
                    <div className="nav-avatar">{avatarLetter}</div>
                    <span>{displayName}</span>
                  </div>
                </NavLink>
                <button className="nav-logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </>
            )}

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="toggle-btn"
            >
              {darkMode ? "🌙 Dark" : "☀️ Light"}
            </button>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctor/:id" element={<DoctorDetails />} />
          <Route path="/book/:id" element={<BookAppointment />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;