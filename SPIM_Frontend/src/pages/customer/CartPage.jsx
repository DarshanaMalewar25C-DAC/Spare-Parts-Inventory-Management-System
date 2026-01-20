import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const CartPage = () => {
  const { cartItems, removeFromCart, getTotal } = useCart();
  const navigate = useNavigate();

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="alert alert-info">
        Your cart is empty.
      </div>
    );
  }

  return (
    <div className="card shadow-sm">
      <div className="card-header">
        <h4 className="mb-0">My Cart</h4>
      </div>

      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-bordered align-middle text-center">
            <thead className="table-light">
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Description</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td>
                    {item.imageUrl && (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        style={{
                          width: "60px",
                          height: "60px",
                          objectFit: "cover",
                        }}
                      />
                    )}
                  </td>
                  <td>{item.name}</td>
                  <td>{item.description}</td>
                  <td>{item.qty}</td>
                  <td>₹{item.sellingPrice}</td>
                  <td>₹{item.sellingPrice * item.qty}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <h5>Total: ₹{getTotal()}</h5>
          <div className="d-flex gap-2">
            <Link to="/customer" className="btn btn-outline-secondary">
              Continue Shopping
            </Link>
            <button
              className="btn btn-success"
              onClick={() => navigate("/customer/checkout")}
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
