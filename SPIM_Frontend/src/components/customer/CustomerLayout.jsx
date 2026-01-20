import { useState } from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import CategorySidebar from "./CategorySidebar.jsx";
import ShopPage from "../../pages/customer/ShopPage.jsx";
import CartPage from "../../pages/customer/CartPage.jsx";
import CheckoutPage from "../../pages/customer/CheckoutPage.jsx";
import MyOrdersPage from "../../pages/customer/MyOrdersPage.jsx";

const CustomerLayout = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  return (
    <div className="row mt-3">
      <aside className="col-md-3 mb-3">
        <CategorySidebar
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={setSelectedCategoryId}
        />
      </aside>
      <main className="col-md-9">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="mb-0">Shop</h4>
          <div className="btn-group">
            <Link to="" className="btn btn-outline-secondary btn-sm">
              Products
            </Link>
            <Link to="cart" className="btn btn-outline-secondary btn-sm">
              My Cart
            </Link>
            <Link to="orders" className="btn btn-outline-secondary btn-sm">
              My Orders
            </Link>
          </div>
        </div>

        <Routes>
          <Route
            index
            element={<ShopPage selectedCategoryId={selectedCategoryId} />}
          />
          <Route path="cart" element={<CartPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="orders" element={<MyOrdersPage />} />
          <Route path="*" element={<Navigate to="" />} />
        </Routes>
      </main>
    </div>
  );
};

export default CustomerLayout;
