import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    imageUrl: "",
    name: "",
    description: "",
    categoryId: "",
    supplierId: "",
    availableQuantity: 0,
    suppliedQuantity: 0,
    purchasePrice: 0,
    sellingPrice: 0,
    status: "ACTIVE",
  });

  const loadAll = async () => {
    const [prodRes, catRes, supRes] = await Promise.all([
      axiosClient.get("/api/admin/products"),
      axiosClient.get("/api/admin/categories"),
      axiosClient.get("/api/admin/suppliers"),
    ]);
    setProducts(prodRes.data);
    setCategories(catRes.data);
    setSuppliers(supRes.data);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "availableQuantity" ||
        name === "suppliedQuantity" ||
        name === "purchasePrice" ||
        name === "sellingPrice"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    }));
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      imageUrl: "",
      name: "",
      description: "",
      categoryId: "",
      supplierId: "",
      availableQuantity: 0,
      suppliedQuantity: 0,
      purchasePrice: 0,
      sellingPrice: 0,
      status: "ACTIVE",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      categoryId: Number(form.categoryId),
      supplierId: Number(form.supplierId),
    };

    if (editingId) {
      await axiosClient.put(`/api/admin/products/${editingId}`, payload);
    } else {
      await axiosClient.post("/api/admin/products", payload);
    }
    await loadAll();
    resetForm();
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setForm({
      imageUrl: p.imageUrl || "",
      name: p.name || "",
      description: p.description || "",
      categoryId: p.categoryId?.toString() ?? "",
      supplierId: p.supplierId?.toString() ?? "",
      availableQuantity: p.availableQuantity ?? 0,
      suppliedQuantity: p.suppliedQuantity ?? 0,
      purchasePrice: p.purchasePrice ?? 0,
      sellingPrice: p.sellingPrice ?? 0,
      status: p.status || "ACTIVE",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await axiosClient.delete(`/api/admin/products/${id}`);
    await loadAll();
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h4 className="mb-0">All Products</h4>
      </div>

      <div className="card-body">
        {/* Form */}
        <form className="row g-3 mb-4" onSubmit={handleSubmit}>
          <div className="col-md-3">
            <label className="form-label">Image URL</label>
            <input
              className="form-control"
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleChange}
              placeholder="/images/led-bulb.jpg"
            />
          </div>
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
          <div className="col-md-6">
            <label className="form-label">Description</label>
            <input
              className="form-control"
              name="description"
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-3">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              name="categoryId"
              value={form.categoryId}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <label className="form-label">Supplier</label>
            <select
              className="form-select"
              name="supplierId"
              value={form.supplierId}
              onChange={handleChange}
              required
            >
              <option value="">Select Supplier</option>
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-2">
            <label className="form-label">Avail Qty</label>
            <input
              type="number"
              className="form-control"
              name="availableQuantity"
              value={form.availableQuantity}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-2">
            <label className="form-label">Supplied Qty</label>
            <input
              type="number"
              className="form-control"
              name="suppliedQuantity"
              value={form.suppliedQuantity}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-2">
            <label className="form-label">Purchase</label>
            <input
              type="number"
              className="form-control"
              name="purchasePrice"
              value={form.purchasePrice}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-2">
            <label className="form-label">Selling</label>
            <input
              type="number"
              className="form-control"
              name="sellingPrice"
              value={form.sellingPrice}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-2">
            <label className="form-label">Status</label>
            <select
              className="form-select"
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="ACTIVE">ACTIVE</option>
              <option value="INACTIVE">INACTIVE</option>
            </select>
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
            <button type="submit" className="btn btn-success">
              {editingId ? "Update Product" : "Add Product"}
            </button>
          </div>
        </form>

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Description</th>
                <th>Category</th>
                <th>Supplier</th>
                <th>Avail Qty</th>
                <th>Supplied Qty</th>
                <th>Purchase</th>
                <th>Selling</th>
                <th>Profit/unit</th>
                <th>Status</th>
                <th style={{ width: "140px" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 && (
                <tr>
                  <td colSpan="12" className="text-center text-muted">
                    No products found.
                  </td>
                </tr>
              )}
              {products.map((p) => {
                const profitPerUnit =
                  (p.sellingPrice || 0) - (p.purchasePrice || 0);
                return (
                  <tr key={p.id}>
                    <td>
                      {p.imageUrl && (
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          style={{
                            height: "50px",
                            width: "50px",
                            objectFit: "cover",
                          }}
                        />
                      )}
                    </td>
                    <td>{p.name}</td>
                    <td>{p.description}</td>
                    <td>{p.categoryName}</td>
                    <td>{p.supplierName}</td>
                    <td>{p.availableQuantity}</td>
                    <td>{p.suppliedQuantity}</td>
                    <td>{p.purchasePrice}</td>
                    <td>{p.sellingPrice}</td>
                    <td>{profitPerUnit}</td>
                    <td>{p.status}</td>
                    <td>
                      <div className="btn-group btn-group-sm">
                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          onClick={() => handleEdit(p)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline-danger"
                          onClick={() => handleDelete(p.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
