import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import axiosClient from "../../api/axiosClient";

const CheckoutPage = () => {
  const { cartItems, getTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState(""); // we'll map this to customerMobile
  const [loading, setLoading] = useState(false);

  const totalAmount = getTotal(); // not required by backend, but fine to use in UI

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="alert alert-warning">
        Your cart is empty. Please add products before checkout.
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    if (!customerName || !mobile) {
      alert("Please enter your Name and Mobile Number.");
      return;
    }

    const razorpayOrderId = "dummy_" + Date.now();

    // ✅ This shape now matches your OrderRequest DTO:
    // items, customerName, customerMobile
    const orderRequest = {
      customerName,
      customerMobile: mobile, // ✅ EXACT FIELD NAME AS BACKEND
      items: cartItems.map((item) => ({
        productId: item.id,
        quantity: item.qty,
      })),
    };

    try {
      setLoading(true);

      const res = await axiosClient.post(
        `/api/customer/orders/create?razorpayOrderId=${encodeURIComponent(
          razorpayOrderId
        )}`,
        orderRequest
      );

      console.log("Order created:", res.data);

      clearCart();
      alert("✅ Payment successful! Order placed.");
      navigate("/customer/orders");
    } catch (error) {
      console.error("Checkout Error:", error);

      if (error.status) {
        alert(`Checkout failed (${error.status}): ${error.message}`);
      } else {
        alert(error.message || "Network error or backend not reachable.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header">
        <h4 className="mb-0">Checkout</h4>
      </div>

      <div className="card-body">
        {/* Customer Details */}
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Full Name</label>
            <input
              className="form-control"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Enter your name"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Mobile</label>
            <input
              className="form-control"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Enter mobile number"
            />
          </div>
        </div>

        {/* Order Summary */}
        <div className="table-responsive mb-3">
          <table className="table table-bordered">
            <thead className="table-light">
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.qty}</td>
                  <td>₹{item.sellingPrice}</td>
                  <td>₹{item.qty * item.sellingPrice}</td>
                </tr>
              ))}
              <tr>
                <th colSpan="3" className="text-end">
                  Grand Total
                </th>
                <th>₹{totalAmount}</th>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Pay Button */}
        <div className="d-flex justify-content-end">
          <button
            className="btn btn-success"
            disabled={loading}
            onClick={handlePlaceOrder}
          >
            {loading ? "Processing..." : "Pay & Confirm Order"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
