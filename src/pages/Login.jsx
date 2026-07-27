import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const validUser = process.env.REACT_APP_LOGIN_USER || "Avinash";
    const validPass = process.env.REACT_APP_LOGIN_PASS || "Avinash@123";

    if (form.username === validUser && form.password === validPass) {
      localStorage.setItem("auth", "true");
      localStorage.setItem("role", "admin");
      navigate("/");
    } else {
      setError("Invalid username or password");
    }
  };

  const handleGuest = () => {
    localStorage.setItem("auth", "true");
    localStorage.setItem("role", "guest");
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">SADGURU KRUPA</div>
        <div className="login-tagline">All Mob &amp; Dish TV Recharge Services</div>
        <h2 className="login-title">Sign In</h2>
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
            Login as Admin
          </button>
        </form>
        <div className="login-divider">or</div>
        <button className="btn btn-secondary" style={{ width: "100%", justifyContent: "center" }} onClick={handleGuest}>
          👁️ Continue as Guest
        </button>
      </div>
    </div>
  );
};

export default Login;
