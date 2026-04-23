import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    if (!loggedInUser) {
      navigate("/login");
    } else {
      setUser(loggedInUser);
    }
    const data = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(data);
  }, [navigate]);

  const handleDelete = (index) => {
    const updated = appointments.filter((_, i) => i !== index);
    setAppointments(updated);
    localStorage.setItem("appointments", JSON.stringify(updated));
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) return null;

  const avatarLetter = user.name?.charAt(0).toUpperCase();

  return (
    <div className="dash">

      {/* SIDEBAR */}
      <div className="dash-sidebar">
        <div className="dash-logo">🏥 HealthCare</div>

        <div className="dash-profile-mini">
          <div className="dash-avatar-sm">{avatarLetter}</div>
          <div>
            <p className="dash-name-sm">{user.name}</p>
            <p className="dash-role-sm">{user.role || "Patient"}</p>
          </div>
        </div>

        <nav className="dash-nav">
          <button
            className={`dash-nav-item ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            <span>📊</span> Overview
          </button>
          <button
            className={`dash-nav-item ${activeTab === "appointments" ? "active" : ""}`}
            onClick={() => setActiveTab("appointments")}
          >
            <span>📅</span> Appointments
          </button>
          <button
            className={`dash-nav-item ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            <span>👤</span> My Profile
          </button>
          <Link to="/" className="dash-nav-item">
            <span>🔍</span> Find Doctors
          </Link>
        </nav>

        <button className="dash-logout" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="dash-main">

        {/* TOP BAR */}
        <div className="dash-topbar">
          <div>
            <h2 className="dash-greeting">Good day, {user.name}! 👋</h2>
            <p className="dash-date">
              {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>
          <div className="dash-topbar-right">
            <div className="dash-notif">🔔</div>
            <div className="dash-avatar-top">{avatarLetter}</div>
          </div>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="dash-content">

            {/* Stats */}
            <div className="dash-stats">
              <div className="dash-stat-card teal">
                <div className="dash-stat-icon">📅</div>
                <div>
                  <p className="dash-stat-num">{appointments.length}</p>
                  <p className="dash-stat-lbl">Total Appointments</p>
                </div>
              </div>
              <div className="dash-stat-card blue">
                <div className="dash-stat-icon">✅</div>
                <div>
                  <p className="dash-stat-num">{appointments.length}</p>
                  <p className="dash-stat-lbl">Upcoming</p>
                </div>
              </div>
              <div className="dash-stat-card purple">
                <div className="dash-stat-icon">👨‍⚕️</div>
                <div>
                  <p className="dash-stat-num">4</p>
                  <p className="dash-stat-lbl">Doctors Available</p>
                </div>
              </div>
              <div className="dash-stat-card green">
                <div className="dash-stat-icon">❌</div>
                <div>
                  <p className="dash-stat-num">0</p>
                  <p className="dash-stat-lbl">Cancelled</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="dash-section">
              <h3 className="dash-section-title">⚡ Quick Actions</h3>
              <div className="dash-quick-grid">
                <Link to="/">
                  <div className="dash-quick-card">
                    <span className="dash-quick-icon" style={{background: "#e0f2fe"}}>🔍</span>
                    <p>Find a Doctor</p>
                  </div>
                </Link>
                <div className="dash-quick-card" onClick={() => setActiveTab("appointments")}>
                  <span className="dash-quick-icon" style={{background: "#f0fdf4"}}>📅</span>
                  <p>My Appointments</p>
                </div>
                <div className="dash-quick-card" onClick={() => setActiveTab("profile")}>
                  <span className="dash-quick-icon" style={{background: "#fdf4ff"}}>👤</span>
                  <p>My Profile</p>
                </div>
                <div className="dash-quick-card">
                  <span className="dash-quick-icon" style={{background: "#fff7ed"}}>💊</span>
                  <p>Prescriptions</p>
                </div>
              </div>
            </div>

            {/* Recent Appointments */}
            <div className="dash-section">
              <div className="dash-section-header">
                <h3 className="dash-section-title">📅 Recent Appointments</h3>
                <button className="dash-view-all" onClick={() => setActiveTab("appointments")}>
                  View All →
                </button>
              </div>

              {appointments.length === 0 ? (
                <div className="dash-empty">
                  <p className="dash-empty-icon">🏥</p>
                  <h4>No appointments yet</h4>
                  <p>Book your first appointment with a specialist</p>
                  <Link to="/">
                    <button className="dash-book-btn">🔍 Find a Doctor</button>
                  </Link>
                </div>
              ) : (
                appointments.slice(0, 2).map((appt, index) => (
                  <div key={index} className="dash-appt-row">
                    <div className="dash-appt-avatar">{appt.doctorName?.charAt(0)}</div>
                    <div className="dash-appt-info">
                      <p className="dash-appt-name">{appt.doctorName}</p>
                      <p className="dash-appt-spec">{appt.specialization}</p>
                    </div>
                    <div className="dash-appt-meta">
                      <p>📅 {appt.date}</p>
                      <p>⏰ {appt.time}</p>
                    </div>
                    <span className="dash-appt-status">Upcoming</span>
                  </div>
                ))
              )}
            </div>

          </div>
        )}

        {/* APPOINTMENTS TAB */}
        {activeTab === "appointments" && (
          <div className="dash-content">
            <div className="dash-section">
              <div className="dash-section-header">
                <h3 className="dash-section-title">📅 All Appointments</h3>
                <Link to="/">
                  <button className="dash-book-btn">+ Book New</button>
                </Link>
              </div>

              {appointments.length === 0 ? (
                <div className="dash-empty">
                  <p className="dash-empty-icon">🏥</p>
                  <h4>No appointments yet</h4>
                  <p>Book your first appointment with a specialist</p>
                  <Link to="/">
                    <button className="dash-book-btn">🔍 Find a Doctor</button>
                  </Link>
                </div>
              ) : (
                appointments.map((appt, index) => (
                  <div key={index} className="dash-appt-row">
                    <div className="dash-appt-avatar">{appt.doctorName?.charAt(0)}</div>
                    <div className="dash-appt-info">
                      <p className="dash-appt-name">{appt.doctorName}</p>
                      <p className="dash-appt-spec">{appt.specialization}</p>
                    </div>
                    <div className="dash-appt-meta">
                      <p>📅 {appt.date}</p>
                      <p>⏰ {appt.time}</p>
                    </div>
                    <span className="dash-appt-status">Upcoming</span>
                    <button className="dash-cancel-btn" onClick={() => handleDelete(index)}>
                      Cancel
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === "profile" && (
          <div className="dash-content">
            <div className="dash-section">
              <h3 className="dash-section-title">👤 My Profile</h3>

              <div className="dash-profile-card">
                <div className="dash-profile-top">
                  <div className="dash-profile-avatar">{avatarLetter}</div>
                  <div>
                    <h3 className="dash-profile-name">{user.name}</h3>
                    <span className="dash-profile-badge">{user.role || "Patient"}</span>
                  </div>
                </div>

                <div className="dash-profile-details">
                  <div className="dash-profile-row">
                    <span className="dash-profile-icon">📧</span>
                    <div>
                      <p className="dash-profile-label">Email Address</p>
                      <p className="dash-profile-value">{user.email}</p>
                    </div>
                  </div>
                  <div className="dash-profile-row">
                    <span className="dash-profile-icon">🏥</span>
                    <div>
                      <p className="dash-profile-label">Account Type</p>
                      <p className="dash-profile-value">{user.role || "Patient"}</p>
                    </div>
                  </div>
                  <div className="dash-profile-row">
                    <span className="dash-profile-icon">📅</span>
                    <div>
                      <p className="dash-profile-label">Member Since</p>
                      <p className="dash-profile-value">April 2026</p>
                    </div>
                  </div>
                  <div className="dash-profile-row">
                    <span className="dash-profile-icon">✅</span>
                    <div>
                      <p className="dash-profile-label">Total Appointments</p>
                      <p className="dash-profile-value">{appointments.length} appointments</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;