import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCustomers, deleteCustomer, updateCustomer } from "../services/customerService";
import Notification from "../components/Notification";

// Map status to CSS row class
const statusClass = {
  Active: "row-green",
  "Expiring Soon": "row-yellow",
  Expired: "row-red",
};

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("role") === "admin";

  const fetchCustomers = (mobile = "") => {
    setLoading(true);
    getCustomers(mobile)
      .then((res) => setCustomers(res.data))
      .catch(() => setError("Failed to load customers"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Search with debounce-like on button click
  const handleSearch = () => fetchCustomers(search);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this customer?")) return;
    try {
      await deleteCustomer(id);
      setCustomers((prev) => prev.filter((c) => c._id !== id));
    } catch {
      alert("Failed to delete customer");
    }
  };

  // "Recharge Again" resets rechargeDate to today, keeps same validity
  const handleRechargeAgain = async (customer) => {
    const today = new Date().toISOString().split("T")[0];
    try {
      const res = await updateCustomer(customer._id, {
        ...customer,
        rechargeDate: today,
      });
      setCustomers((prev) =>
        prev.map((c) => (c._id === customer._id ? res.data : c))
      );
    } catch {
      alert("Failed to recharge");
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="page">
      <Notification customers={customers} />
      <div className="list-header">
        <h2 className="page-title">All Customers</h2>
        {isAdmin && (
          <button className="btn btn-primary" onClick={() => navigate("/add")}>+ Add Customer</button>
        )}
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by mobile number..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            if (e.target.value === "") fetchCustomers(); // reset on clear
          }}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button className="btn btn-secondary" onClick={handleSearch}>
          Search
        </button>
      </div>

      {/* Legend */}
      <div className="legend">
        <span className="legend-item green">● Active</span>
        <span className="legend-item yellow">● Expiring Soon</span>
        <span className="legend-item red">● Expired</span>
      </div>

      {customers.length === 0 ? (
        <p className="no-data">No customers found.</p>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="table-wrapper desktop-table">
            <table className="table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Mobile</th>
                  <th>Recharge Date</th>
                  <th>Validity</th>
                  <th>Expiry Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c, i) => (
                  <tr key={c._id} className={statusClass[c.status]}>
                    <td>{i + 1}</td>
                    <td>{c.name}</td>
                    <td>{isAdmin ? c.mobile : "XXXXXXXXXX"}</td>
                    <td>{new Date(c.rechargeDate).toLocaleDateString()}</td>
                    <td>{c.validityDays} days</td>
                    <td>{new Date(c.expiryDate).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge badge-${c.status.replace(" ", "-").toLowerCase()}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="actions">
                      {isAdmin && (
                        <>
                          <button className="btn btn-sm btn-edit" onClick={() => navigate("/add", { state: { customer: c } })}>Edit</button>
                          <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c._id)}>Delete</button>
                          {(c.status === "Expired" || c.status === "Expiring Soon") && (
                            <button className="btn btn-sm btn-recharge" onClick={() => handleRechargeAgain(c)}>🔄 Recharge</button>
                          )}
                        </>
                      )}
                      {!isAdmin && <span style={{color:"#475569",fontSize:"0.78rem"}}>View only</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="mobile-cards">
            {customers.map((c, i) => (
              <div key={c._id} className={`customer-card card-${statusClass[c.status].replace("row-", "")}`}>
                <div className="card-header">
                  <span className="card-index">#{i + 1}</span>
                  <span className={`badge badge-${c.status.replace(" ", "-").toLowerCase()}`}>{c.status}</span>
                </div>
                <div className="card-name">{c.name}</div>
                <div className="card-row"><span>Mobile</span><span>{isAdmin ? c.mobile : "XXXXXXXXXX"}</span></div>
                <div className="card-row"><span>Recharge</span><span>{new Date(c.rechargeDate).toLocaleDateString()}</span></div>
                <div className="card-row"><span>Validity</span><span>{c.validityDays} days</span></div>
                <div className="card-row"><span>Expiry</span><span>{new Date(c.expiryDate).toLocaleDateString()}</span></div>
                <div className="card-actions">
                  {isAdmin && (
                    <>
                      <button className="btn btn-sm btn-edit" onClick={() => navigate("/add", { state: { customer: c } })}>Edit</button>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c._id)}>Delete</button>
                      {(c.status === "Expired" || c.status === "Expiring Soon") && (
                        <button className="btn btn-sm btn-recharge" onClick={() => handleRechargeAgain(c)}>🔄 Recharge</button>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default CustomerList;
