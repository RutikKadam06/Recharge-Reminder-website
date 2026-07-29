import { useEffect, useState } from "react";
import { getCustomers } from "../services/customerService";
import Notification from "../components/Notification";

const Dashboard = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const isAdmin = localStorage.getItem("role") === "admin";

  useEffect(() => {
    getCustomers()
      .then((res) => setCustomers(res.data))
      .catch(() => setError("Failed to load customers"))
      .finally(() => setLoading(false));
  }, []);

  const total = customers.length;
  const expiringSoon = customers.filter((c) => c.status === "Expiring Soon");
  const expired = customers.filter((c) => c.status === "Expired");

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="page">
      <Notification customers={customers} />
      <h2 className="page-title">Dashboard</h2>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-number">{total}</div>
          <div className="stat-label">Total Customers</div>
        </div>
        <div className="stat-card yellow">
          <div className="stat-number">{expiringSoon.length}</div>
          <div className="stat-label">Expiring Soon (≤3 days)</div>
        </div>
        <div className="stat-card red">
          <div className="stat-number">{expired.length}</div>
          <div className="stat-label">Expired</div>
        </div>
        <div className="stat-card green">
          <div className="stat-number">{total - expiringSoon.length - expired.length}</div>
          <div className="stat-label">Active</div>
        </div>
      </div>

      {/* Expiring Soon List */}
      {expiringSoon.length > 0 && (
        <div className="dashboard-section">
          <h3>⚠️ Expiring Soon</h3>
          <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Mobile</th>
                <th>Expiry Date</th>
              </tr>
            </thead>
            <tbody>
              {expiringSoon.map((c) => (
                <tr key={c._id} className="row-yellow">
                  <td>{c.name}</td>
                  <td>{isAdmin ? c.mobile : "XXXXXXXXXX"}</td>
                  <td>{new Date(c.expiryDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      )}

      {/* Expired List */}
      {expired.length > 0 && (
        <div className="dashboard-section">
          <h3>❌ Expired Customers</h3>
          <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Mobile</th>
                <th>Expiry Date</th>
              </tr>
            </thead>
            <tbody>
              {expired.map((c) => (
                <tr key={c._id} className="row-red">
                  <td>{c.name}</td>
                  <td>{isAdmin ? c.mobile : "XXXXXXXXXX"}</td>
                  <td>{new Date(c.expiryDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      )}

      {expiringSoon.length === 0 && expired.length === 0 && (
        <p className="all-good">✅ All customers are active!</p>
      )}
    </div>
  );
};

export default Dashboard;
