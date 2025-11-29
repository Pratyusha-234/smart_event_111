import { useEffect, useState } from "react";
import {
  fetchVendors,
  deleteVendor,
  getVendorEvents,
} from "../../api/vendors.js";
import { useAuth } from "../../context/AuthContext.jsx";

const VendorList = () => {
  const { user } = useAuth();
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [vendorEvents, setVendorEvents] = useState([]);

  useEffect(() => {
    loadVendors();
  }, []);

  const loadVendors = async () => {
    try {
      setLoading(true);
      const data = await fetchVendors();
      setVendors(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load vendors");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this vendor?")) return;
    try {
      await deleteVendor(id);
      setVendors(vendors.filter((v) => v.id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete vendor");
    }
  };

  const handleViewEvents = async (vendorId) => {
    try {
      const events = await getVendorEvents(vendorId);
      setVendorEvents(events);
      setSelectedVendor(vendorId);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to load vendor events");
    }
  };

  const canEdit = user?.role === "ADMIN" || user?.role === "ORGANIZER";
  const canDelete = user?.role === "ADMIN";

  if (loading) return <div className="loading-spinner">Loading vendors...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <section>
      <header className="section-header">
        <h2>Vendors</h2>
        {canEdit && (
          <button
            onClick={() => alert("Create vendor form - to be implemented")}
            className="btn btn-primary"
          >
            Add Vendor
          </button>
        )}
      </header>
      {vendors.length === 0 ? (
        <div className="empty-state">
          <p>No vendors found. {canEdit && "Add your first vendor"}</p>
        </div>
      ) : (
        <>
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Service Type</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((vendor) => (
                <tr key={vendor.id}>
                  <td>{vendor.name}</td>
                  <td>{vendor.service_type || "-"}</td>
                  <td>
                    <a href={`mailto:${vendor.contact_email}`}>
                      {vendor.contact_email}
                    </a>
                  </td>
                  <td>
                    <a href={`tel:${vendor.contact_phone}`}>
                      {vendor.contact_phone}
                    </a>
                  </td>
                  <td>
                    <button
                      onClick={() => handleViewEvents(vendor.id)}
                      className="btn btn-secondary"
                      style={{ marginRight: "0.5rem" }}
                    >
                      View Events
                    </button>
                    {canEdit && (
                      <button
                        onClick={() => alert("Edit vendor - to be implemented")}
                        className="btn btn-secondary"
                        style={{ marginRight: "0.5rem" }}
                      >
                        Edit
                      </button>
                    )}
                    {canDelete && (
                      <button
                        onClick={() => handleDelete(vendor.id)}
                        className="btn"
                        style={{ background: "var(--error)", color: "white" }}
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {selectedVendor && vendorEvents.length > 0 && (
            <div style={{ marginTop: "2rem" }}>
              <h3>
                Events for {vendors.find((v) => v.id === selectedVendor)?.name}
              </h3>
              <table className="table">
                <thead>
                  <tr>
                    <th>Event Name</th>
                    <th>Type</th>
                    <th>Start Date</th>
                    <th>Role</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {vendorEvents.map((ev) => (
                    <tr key={ev.id}>
                      <td>{ev.event_name}</td>
                      <td>{ev.event_type}</td>
                      <td>
                        {ev.start_date
                          ? new Date(ev.start_date).toLocaleDateString()
                          : "-"}
                      </td>
                      <td>{ev.role || "-"}</td>
                      <td>
                        <span
                          className={`status-badge status-${
                            ev.status?.toLowerCase() || "pending"
                          }`}
                        >
                          {ev.status || "PENDING"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                onClick={() => setSelectedVendor(null)}
                className="btn btn-secondary"
                style={{ marginTop: "1rem" }}
              >
                Close
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default VendorList;
