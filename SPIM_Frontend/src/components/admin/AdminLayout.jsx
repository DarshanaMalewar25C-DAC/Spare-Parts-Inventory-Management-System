import { Link, Routes, Route, Navigate } from "react-router-dom";
import AdminDashboard from "../../pages/admin/AdminDashboard.jsx";
import InventoryPage from "../../pages/admin/InventoryPage.jsx";
import SupplierPage from "../../pages/admin/SupplierPage.jsx";
import CategoryPage from "../../pages/admin/CategoryPage.jsx";
import ProductPage from "../../pages/admin/ProductPage.jsx";
import AdminOrdersPage from "../../pages/admin/AdminOrdersPage.jsx";

const AdminLayout = () => (
  <div className="row mt-3">
    <aside className="col-md-3 col-lg-3 mb-3">
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Admin Panel</h5>
        </div>
        <div className="list-group list-group-flush">
          <Link to="" className="list-group-item list-group-item-action">
            Dashboard
          </Link>
          <Link to="inventory" className="list-group-item list-group-item-action">
            Inventory Data
          </Link>
          <Link to="suppliers" className="list-group-item list-group-item-action">
            Suppliers
          </Link>
          <Link to="categories" className="list-group-item list-group-item-action">
            Product Categories
          </Link>
          <Link to="products" className="list-group-item list-group-item-action">
            All Products
          </Link>
          <Link to="orders" className="list-group-item list-group-item-action">
            All Orders
          </Link>
        </div>
      </div>
    </aside>

    <main className="col-md-9 col-lg-9">
      <Routes>
        <Route index element={<AdminDashboard />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="suppliers" element={<SupplierPage />} />
        <Route path="categories" element={<CategoryPage />} />
        <Route path="products" element={<ProductPage />} />
        <Route path="orders" element={<AdminOrdersPage />} />
        <Route path="*" element={<Navigate to="" />} />
      </Routes>
    </main>
  </div>
);

export default AdminLayout;
