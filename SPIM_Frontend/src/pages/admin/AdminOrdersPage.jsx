import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get("/api/admin/orders");
      setOrders(res.data || []);
    } catch (error) {
      console.error("Load All Orders Error:", error);
      alert(
        `Failed to load orders${
          error.status ? ` (${error.status})` : ""
        }: ${error.message || "Error"}`
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  if (loading) {
    return <p>Loading orders...</p>;
  }

  return (
    <div className="card shadow-sm">
      <div className="card-header">
        <h4 className="mb-0">All Orders</h4>
      </div>

      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Name</th>
                <th>Description</th>
                <th>Qty</th>
                <th>Total</th>
                <th>Customer</th>
                <th>Mobile</th>
                <th>Date</th>
                <th>Payment status</th>
                <th>Order status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 && (
                <tr>
                  <td colSpan="11" className="text-center text-muted">
                    No orders found.
                  </td>
                </tr>
              )}

              {orders.map((o, idx) => {
                const items = o.items || [];
                const firstItem = items[0] || {};
                const totalQty = items.reduce(
                  (sum, it) => sum + (it.quantity || 0),
                  0
                );

                return (
                  <tr key={o.id}>
                    <td>{idx + 1}</td>

                    {/* Product image */}
                    <td>
                      {firstItem.productImage && (
                        <img
                          src={firstItem.productImage}
                          alt={firstItem.productName}
                          style={{
                            width: "50px",
                            height: "50px",
                            objectFit: "cover",
                          }}
                        />
                      )}
                    </td>

                    {/* Product name */}
                    <td>{firstItem.productName || "(Multiple items)"}</td>

                    {/* Description – we don’t have description in DTO,
                        so we show product name or a placeholder */}
                    <td>{firstItem.productName || "-"}</td>

                    {/* Total quantity across all items */}
                    <td>{totalQty}</td>

                    {/* Order total from backend */}
                    <td>₹{o.totalAmount ?? 0}</td>

                    {/* Customer details */}
                    <td>{o.customerName}</td>
                    <td>{o.customerMobile}</td>

                    {/* Date */}
                    <td>
                      {o.orderDate
                        ? new Date(o.orderDate).toLocaleString()
                        : ""}
                    </td>

                    {/* Payment status */}
                    <td>
                      <span
                        className={`badge ${
                          o.paymentStatus === "PAID"
                            ? "bg-success"
                            : o.paymentStatus === "PENDING"
                            ? "bg-warning text-dark"
                            : "bg-secondary"
                        }`}
                      >
                        {o.paymentStatus}
                      </span>
                    </td>

                    {/* Delivery / order status */}
                    <td>
                      <span
                        className={`badge ${
                          o.orderStatus === "CONFIRMED"
                            ? "bg-primary"
                            : o.orderStatus === "CANCELLED"
                            ? "bg-danger"
                            : o.orderStatus === "DELIVERED"
                            ? "bg-success"
                            : "bg-secondary"
                        }`}
                      >
                        {o.orderStatus || "N/A"}
                      </span>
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

export default AdminOrdersPage;
