import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";

const CategorySidebar = ({ selectedCategoryId, onSelectCategory }) => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axiosClient.get("/api/public/categories").then((res) => {
      setCategories(res.data);
    });
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-header">
        <h5 className="mb-0">Categories</h5>
      </div>
      <div className="list-group list-group-flush">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`list-group-item list-group-item-action ${
              selectedCategoryId === c.id ? "active" : ""
            }`}
            onClick={() => onSelectCategory(c.id)}
          >
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySidebar;
