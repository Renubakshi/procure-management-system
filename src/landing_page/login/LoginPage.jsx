import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const res = await fetch("http://localhost:8000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || "Invalid credentials");
      return;
    }

    // ✅ Login success — get role from backend
    login(data.user.role);

    // Navigate based on role
    if (data.user.role === "PI") navigate("/dashboard/pi");
    else if (data.user.role === "RND") navigate("/dashboard/rnd");
    else if (data.user.role === "DEAN") navigate("/dashboard/dean");
  } catch (err) {
    console.error(err);
    setError("Server error. Please try again later.");
  }
};



  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "350px" }}>
        <h4 className="text-center mb-3">Procure Management System</h4>
        <h6 className="text-center text-muted mb-4">Login to continue</h6>

        {error && (
          <div className="alert alert-danger py-2 text-center">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 fw-semibold">
            Login
          </button>
        </form>
        <p className="text-center text-muted mt-4 mb-0" style={{ fontSize: "0.85rem" }}>
           © {new Date().getFullYear()} HOD OFFICE, CSE, IIT BHILAI
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
