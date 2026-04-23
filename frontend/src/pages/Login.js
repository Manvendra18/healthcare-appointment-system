import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
localStorage.setItem("token", data.token);
        navigate("/dashboard");
      } else {
        setError(data.message || "Login failed!");
      }
    } catch (err) {
      setError("Server error. Make sure backend is running!");
    }

    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">👋 Welcome Back!</h2>
        <p className="auth-subtitle">Login to your account</p>

        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleLogin}>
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
            placeholder="Enter your password"
            className="auth-input"
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/signup" className="auth-link">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;