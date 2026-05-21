import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { addCustomer, updateCustomer } from "../services/customerService";

// Reusable form for both Add and Edit
const AddCustomer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const editData = location.state?.customer; // passed from CustomerList when editing

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    rechargeDate: "",
    validityDays: "",
  });
  const [expiryPreview, setExpiryPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Pre-fill form if editing
  useEffect(() => {
    if (editData) {
      setForm({
        name: editData.name,
        mobile: editData.mobile,
        rechargeDate: editData.rechargeDate?.split("T")[0],
        validityDays: editData.validityDays,
      });
    }
  }, [editData]);

  // Auto-calculate expiry date preview whenever rechargeDate or validityDays changes
  useEffect(() => {
    if (form.rechargeDate && form.validityDays) {
      const expiry = new Date(form.rechargeDate);
      expiry.setDate(expiry.getDate() + Number(form.validityDays));
      setExpiryPreview(expiry.toLocaleDateString());
    } else {
      setExpiryPreview("");
    }
  }, [form.rechargeDate, form.validityDays]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Restrict mobile to digits only, max 10
    if (name === "mobile") {
      const digits = value.replace(/\D/g, "").slice(0, 10);
      setForm({ ...form, mobile: digits });
      return;
    }
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (editData) {
        await updateCustomer(editData._id, form);
      } else {
        await addCustomer(form);
      }
      navigate("/customers");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2 className="page-title">{editData ? "Edit Customer" : "Add New Customer"}</h2>
      <div className="form-card">
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Customer Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              placeholder="Enter 10-digit mobile number"
              value={form.mobile}
              onChange={handleChange}
              maxLength={10}
              pattern="[0-9]{10}"
              title="Mobile number must be exactly 10 digits"
              required
            />
          </div>

          <div className="form-group">
            <label>Recharge Date</label>
            <input
              type="date"
              name="rechargeDate"
              value={form.rechargeDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Plan Validity (days)</label>
            <input
              type="number"
              name="validityDays"
              placeholder="e.g. 28, 56, 84"
              value={form.validityDays}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          {/* Auto-calculated expiry preview */}
          {expiryPreview && (
            <div className="expiry-preview">
              📅 Expiry Date: <strong>{expiryPreview}</strong>
            </div>
          )}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving..." : editData ? "Update Customer" : "Add Customer"}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate("/customers")}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCustomer;
