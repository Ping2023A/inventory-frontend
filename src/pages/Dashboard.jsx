import { useEffect, useState } from "react";
import API from "../api/api";
import "../styles/Dashboard.css";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const Dashboard = () => {
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get("/inventory");
        setInventory(res.data || []);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      }
    };

    fetchData();
  }, []);

  // ===== SAFETY DEFAULTS =====
  const safeInventory = Array.isArray(inventory) ? inventory : [];

  // ===== METRICS =====
  const totalProducts = safeInventory.length;

  const totalStock = safeInventory.reduce(
    (sum, item) => sum + (item.current_stock || 0),
    0
  );

  const lowStockItems = safeInventory.filter(
    (i) => (i.current_stock || 0) > 0 && i.current_stock <= 10
  );

  const outOfStockItems = safeInventory.filter(
    (i) => (i.current_stock || 0) === 0
  );

  const inStockItems =
    totalProducts - lowStockItems.length - outOfStockItems.length;

  // ===== CHART DATA =====
  const chartData = [
    { name: "In Stock", value: inStockItems },
    { name: "Low Stock", value: lowStockItems.length },
    { name: "Out of Stock", value: outOfStockItems.length }
  ];

  return (
    <div className="dashboard-container">

      {/* ===== HEADER ===== */}
      <div className="dashboard-header">
        <h2>Inventory Dashboard</h2>
        <p>Real-time stock overview and analytics</p>
      </div>

      {/* ===== MAIN CHART ===== */}
      <div className="dashboard-card large">

        <div className="card-title">Inventory Overview</div>

        <div style={{ width: "100%", height: 320 }}>

          <ResponsiveContainer>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>

        </div>

      </div>

      {/* ===== STATS GRID ===== */}
      <div className="dashboard-grid">

        <div className="dashboard-card">
          <p>Total Products</p>
          <h2>{totalProducts}</h2>
        </div>

        <div className="dashboard-card">
          <p>Total Stock</p>
          <h2>{totalStock}</h2>
        </div>

        <div className="dashboard-card">
          <p>Low Stock</p>
          <h2>{lowStockItems.length}</h2>
        </div>

        <div className="dashboard-card">
          <p>Out of Stock</p>
          <h2>{outOfStockItems.length}</h2>
        </div>

      </div>

      {/* ===== ALERTS ===== */}
      <div className="dashboard-card">

        <div className="card-title">Alerts</div>

        <div className="alert-list">

          {lowStockItems.length === 0 && outOfStockItems.length === 0 ? (
            <p className="ok-text">All inventory levels are healthy 👍</p>
          ) : (
            <>
              {lowStockItems.map((item) => (
                <p key={item._id} className="warning">
                  ⚠ Low Stock: {item.product_id} ({item.current_stock})
                </p>
              ))}

              {outOfStockItems.map((item) => (
                <p key={item._id} className="danger">
                  ❌ Out of Stock: {item.product_id}
                </p>
              ))}
            </>
          )}

        </div>

      </div>

    </div>
  );
};

export default Dashboard;