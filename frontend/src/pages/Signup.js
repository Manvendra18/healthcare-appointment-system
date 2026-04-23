import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, role: "patient" })
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
localStorage.setItem("token", data.token);
        navigate("/dashboard");
      } else {
        setError(data.message || "Signup failed!");
      }
    } catch (err) {
      setError("Server error. Make sure backend is running!");
    }

    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">🏥 Create Account</h2>
        <p className="auth-subtitle">Join us to book appointments easily</p>

        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSignup}>
          <label className="auth-label">Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            className="auth-input"
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />

          <label className="auth-label">Email Address</label>
          <input
            type="email"
            placeholder="email@example.com"
            className="auth-input"
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />

          <label className="auth-label">Password</label>
          <input
            type="password"
            placeholder="Create a password"
            className="auth-input"
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login" className="auth-link">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;