import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import { useCart } from "../../context/CartContext.jsx";

const ShopPage = ({ selectedCategoryId }) => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    if (!selectedCategoryId) {
      setProducts([]);
      return;
    }
    axiosClient
      .get(`/api/customer/products/category/${selectedCategoryId}`)
      .then((res) => setProducts(res.data));
  }, [selectedCategoryId]);

  if (!selectedCategoryId) {
    return <p>Please select a category from the left side.</p>;
  }

  if (products.length === 0) {
    return <p>No products found in this category.</p>;
  }

  return (
    <div className="row">
      {products.map((p) => (
        <div key={p.id} className="col-md-4 mb-3">
          <div className="card h-100 shadow-sm">
            {p.imageUrl && (
              <img
                src={p.imageUrl}
                className="card-img-top"
                alt={p.name}
                style={{ height: "160px", objectFit: "cover" }}
              />
            )}
            <div className="card-body d-flex flex-direction-column flex-column">
              <h5 className="card-title">{p.name}</h5>
              <p className="card-text small text-muted">{p.description}</p>
              <p className="fw-semibold">₹{p.sellingPrice}</p>
              <button
                className="btn btn-primary mt-auto"
                onClick={() => addToCart(p)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ShopPage;
