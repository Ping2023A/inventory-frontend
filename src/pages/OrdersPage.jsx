import { useEffect, useState } from "react";
import API from "../api/api";
import "../styles/OrdersPage.css";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get("/orders");
        setOrders(res.data || []);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      }
    };

    fetchOrders();
  }, []);

  const safeOrders = orders || [];

  const filteredOrders = safeOrders.filter((o) => {
    const matchesSearch =
      (o.id || "").toLowerCase().includes(search.toLowerCase()) ||
      (o.customer || "").toLowerCase().includes(search.toLowerCase()) ||
      (o.product || "").toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || o.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="orders-page">

      {/* =========================
         REPORT CARDS
      ========================= */}
      <div className="cards">

        <div className="card blue">
          <p>Total Orders</p>
          <h2>{safeOrders.length}</h2>
        </div>

        <div className="card orange">
          <p>Pending</p>
          <h2>{safeOrders.filter(o => o.status === "Pending").length}</h2>
        </div>

        <div className="card green">
          <p>Delivered</p>
          <h2>{safeOrders.filter(o => o.status === "Delivered").length}</h2>
        </div>

        <div className="card red">
          <p>Cancelled</p>
          <h2>{safeOrders.filter(o => o.status === "Cancelled").length}</h2>
        </div>

      </div>

      {/* =========================
         TABLE SECTION
      ========================= */}
      <div className="table-section">

        <div className="table-header">

          <input
            type="text"
            placeholder="Search Order / Customer / Product"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option>Pending</option>
            <option>Shipped</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>

        </div>

        <div className="table-wrapper">

          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((o) => (
                  <tr key={o.id}>
                    <td>{o.id}</td>
                    <td>{o.customer}</td>
                    <td>{o.product}</td>
                    <td>₱{o.total}</td>
                    <td>{o.status}</td>
                    <td>
                      {o.date
                        ? new Date(o.date).toLocaleString()
                        : "-"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No orders found
                  </td>
                </tr>
              )}
            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default OrdersPage;