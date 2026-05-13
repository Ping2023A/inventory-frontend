import { useEffect, useState } from "react";
import { SupplierAPI } from "../api/api";
import "../styles/SuppliersPage.css"

const SuppliersPage = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("supplierToken");

        const res = await SupplierAPI.get("/api/orders", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("ORDER RESPONSE:", res.data);

        const data = res.data?.orders || res.data?.data || res.data || [];

        if (!Array.isArray(data)) {
          throw new Error("Invalid order data");
        }

        setOrders(data);
      } catch (err) {
        console.error("Order fetch error:", err);

        setError(
          err.response?.data?.message ||
            err.response?.data?.error ||
            err.message ||
            "Failed to load orders"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filtered = orders.filter((o) => {
    const keyword = search.toLowerCase();

    return (
      (o.id || "").toLowerCase().includes(keyword) ||
      (o.supplier || "").toLowerCase().includes(keyword) ||
      (o.item || "").toLowerCase().includes(keyword) ||
      (o.status || "").toLowerCase().includes(keyword) ||
      (o.category || "").toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="inventory-page">
      <div className="table-section">
        <div className="table-header">
          <input
            type="text"
            placeholder="Search Order"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {error && <p style={{ color: "red", padding: "10px" }}>{error}</p>}

        <div className="table-wrapper">
          {loading ? (
            <p style={{ padding: "20px" }}>Loading orders...</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Supplier</th>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Status</th>
                  <th>Category</th>
                  <th>Delivery Date</th>
                </tr>
              </thead>

              <tbody>
                {filtered.length > 0 ? (
                  filtered.map((o) => (
                    <tr key={o.id}>
                      <td>{o.id}</td>
                      <td>{o.supplier}</td>
                      <td>{o.item}</td>
                      <td>{o.qty}</td>
                      <td>{o.status}</td>
                      <td>{o.category}</td>
                      <td>{o.deliveryDate}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center" }}>
                      No orders found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default SuppliersPage;