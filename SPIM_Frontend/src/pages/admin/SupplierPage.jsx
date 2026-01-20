import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";

const SupplierPage = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    contactPerson: "",
    email: "",
    phone: "",
    address: "",
  });

  const loadSuppliers = async () => {
    const res = await axiosClient.get("/api/admin/suppliers");
    setSuppliers(res.data);
  };

  useEffect(() => {
    loadSuppliers();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setEditingId(null);
    setForm({
      name: "",
      contactPerson: "",
      email: "",
      phone: "",
      address: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axiosClient.put(`/api/admin/suppliers/${editingId}`, form);
    } else {
      await axiosClient.post("/api/admin/suppliers", form);
    }
    await loadSuppliers();
    resetForm();
  };

  const handleEdit = (s) => {
    setEditingId(s.id);
    setForm({
      name: s.name || "",
      contactPerson: s.contactPerson || "",
      email: s.email || "",
      phone: s.phone || "",
      address: s.address || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this supplier?")) return;
    await axiosClient.delete(`/api/admin/suppliers/${id}`);
    await loadSuppliers();
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h4 className="mb-0">Suppliers</h4>
      </div>

      <div className="card-body">
        {/* Form */}
        <form className="row g-3 mb-4" onSubmit={handleSubmit}>
          <div className="col-md-3">
            <label className="form-label">Name</label>
            <input
              className="form-control"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-3">
            <label className="form-label">Contact Person</label>
            <input
              className="form-control"
              name="contactPerson"
              value={form.contactPerson}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label">Phone</label>
            <input
              className="form-control"
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
          </div>
          <div className="col-12">
            <label className="form-label">Address</label>
            <input
              className="form-control"
              name="address"
              value={form.address}
              onChange={handleChange}
            />
          </div>
          <div className="col-12 d-flex justify-content-end gap-2">
            {editingId && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
            <button type="submit" className="btn btn-primary">
              {editingId ? "Update Supplier" : "Add Supplier"}
            </button>
          </div>
        </form>

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Contact</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th style={{ width: "140px" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-muted">
                    No suppliers found.
                  </td>
                </tr>
              )}
              {suppliers.map((s, idx) => (
                <tr key={s.id}>
                  <td>{idx + 1}</td>
                  <td>{s.name}</td>
                  <td>{s.contactPerson}</td>
                  <td>{s.email}</td>
                  <td>{s.phone}</td>
                  <td>{s.address}</td>
                  <td>
                    <div className="btn-group btn-group-sm">
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => handleEdit(s)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-danger"
                        onClick={() => handleDelete(s.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SupplierPage;
