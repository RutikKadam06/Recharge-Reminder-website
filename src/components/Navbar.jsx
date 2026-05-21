import { NavLink } from "react-router-dom";

const Navbar = () => (
  <nav className="navbar">
    <div className="navbar-brand-block">
      <div className="navbar-company"> SADGURU KRUPA</div>
      <div className="navbar-tagline">All Mob &amp; Dish TV Recharge Services</div>
      
    </div>
    <div className="navbar-links">
      <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
        Dashboard
      </NavLink>
      <NavLink to="/customers" className={({ isActive }) => (isActive ? "active" : "")}>
        Customers
      </NavLink>
      <NavLink to="/add" className={({ isActive }) => (isActive ? "active" : "")}>
        + Add Customer
      </NavLink>
    </div>
  </nav>
);

export default Navbar;
