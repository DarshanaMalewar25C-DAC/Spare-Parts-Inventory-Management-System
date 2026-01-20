import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get("/api/customer/orders");
      setOrders(res.data || []);
    } catch (error) {
      console.error("Load My Orders Error:", error);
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

  const cancelOrder = async (orderId) => {
    if (!window.confirm("Do you really want to cancel this order?")) return;

    try {
      await axiosClient.post(`/api/customer/orders/${orderId}/cancel`);

      // Update UI locally (or call loadOrders() again)
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                // backend may use 'status' or 'deliveryStatus'—handle both
                status: "CANCELLED",
                deliveryStatus: "CANCELLED",
              }
            : o
        )
      );

      alert("Order cancelled.");
    } catch (error) {
      console.error("Cancel Order Error:", error);
      alert(
        `Failed to cancel order${
          error.status ? ` (${error.status})` : ""
        }: ${error.message || "Error"}`
      );
    }
  };

  if (loading) {
    return <p>Loading your orders...</p>;
  }

  return (
    <div className="card shadow-sm">
      <div className="card-header">
        <h4 className="mb-0">My Orders</h4>
      </div>

      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Date</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th style={{ width: "140px" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-muted">
                    You have not placed any orders yet.
                  </td>
                </tr>
              )}

              {orders.map((o, idx) => {
                const status =
                  o.deliveryStatus || o.status || o.orderStatus || "";

                return (
                  <tr key={o.id}>
                    <td>{idx + 1}</td>
                    <td>
                      {o.orderDate
                        ? new Date(o.orderDate).toLocaleString()
                        : ""}
                    </td>
                    <td>₹{o.totalAmount ?? o.total ?? 0}</td>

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

                    <td>
                      <span
                        className={`badge ${
                          status === "CONFIRMED"
                            ? "bg-primary"
                            : status === "CANCELLED"
                            ? "bg-danger"
                            : status === "DELIVERED"
                            ? "bg-success"
                            : "bg-secondary"
                        }`}
                      >
                        {status || "N/A"}
                      </span>
                    </td>

                    <td>
                      {status !== "CANCELLED" && status !== "DELIVERED" && (
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => cancelOrder(o.id)}
                        >
                          Cancel
                        </button>
                      )}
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

export default MyOrdersPage;
