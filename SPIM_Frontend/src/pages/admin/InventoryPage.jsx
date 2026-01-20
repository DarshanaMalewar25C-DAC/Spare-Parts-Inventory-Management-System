import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient.js";

const InventoryPage = () => {
  const [data, setData] = useState(null);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  useEffect(() => {
    axiosClient.get("/api/admin/inventory/today").then((res) => setData(res.data));
  }, []);

  const filter = async () => {
    const res = await axiosClient.post("/api/admin/inventory/filter", { from, to });
    setData(res.data);
  };

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h2>Inventory Data</h2>
      <div>
        <label>From: <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
        <label>To: <input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label>
        <button onClick={filter}>Filter</button>
      </div>
      <p>Total Orders: {data.totalOrders}</p>
      <p>Current Orders: {data.currentOrdersCount}</p>
      <p>Total Revenue: {data.totalRevenue}</p>
      <p>Total Profit: {data.totalProfit}</p>
      <button
        onClick={() => {
          if (!from || !to) return;
          window.open(`http://localhost:8080/api/admin/inventory/export?from=${from}&to=${to}`, "_blank");
        }}
      >
        Download CSV
      </button>
    </div>
  );
};

export default InventoryPage;
