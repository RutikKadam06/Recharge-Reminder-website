import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("role") === "admin";

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand-block">
        <div className="navbar-company">SADGURU KRUPA</div>
        <div className="navbar-tagline">All Mob &amp; Dish TV Recharge Services</div>
      </div>

      <button className="navbar-hamburger" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        <span /><span /><span />
      </button>

      <div className={`navbar-links${open ? " open" : ""}`}>
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")} onClick={() => setOpen(false)}>Dashboard</NavLink>
        <NavLink to="/customers" className={({ isActive }) => (isActive ? "active" : "")} onClick={() => setOpen(false)}>Customers</NavLink>
        {isAdmin && (
          <NavLink to="/add" className={({ isActive }) => (isActive ? "active" : "")} onClick={() => setOpen(false)}>+ Add</NavLink>
        )}
        <span className={`role-badge ${isAdmin ? "role-admin" : "role-guest"}`}>{isAdmin ? "Admin" : "Guest"}</span>
        <button className="btn-logout" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
