import { useEffect, useState } from "react";
import API from "../api/api";
import "../styles/ProductPage.css";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get("/inventory");
        setProducts(res.data);
      } catch (error) {
        console.error("Error fetching inventory:", error);
      }
    };

    fetchData();
  }, []);

  // TOTALS
  const totalProducts = products.length;

  const inStock = products.filter(
    (p) => (p.current_stock || 0) > 10
  ).length;

  const lowStock = products.filter(
    (p) => (p.current_stock || 0) > 0 && (p.current_stock || 0) <= 10
  ).length;

  const outOfStock = products.filter(
    (p) => (p.current_stock || 0) === 0
  ).length;

  // SEARCH
  const filtered = products.filter((p) => {
    const keyword = search.toLowerCase();

    return (
      (p.product_id || "").toLowerCase().includes(keyword) ||
      (p.product_name || "").toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="product-page">

      {/* CARDS */}
      <div className="cards">

        <div className="card blue">
          <p>Total Products</p>
          <h2>{totalProducts}</h2>
        </div>

        <div className="card green">
          <p>In Stock</p>
          <h2>{inStock}</h2>
        </div>

        <div className="card orange">
          <p>Low Stock</p>
          <h2>{lowStock}</h2>
        </div>

        <div className="card red">
          <p>Out of Stock</p>
          <h2>{outOfStock}</h2>
        </div>

      </div>

      {/* TABLE SECTION */}
      <div className="table-section">

        <input
          type="text"
          placeholder="Search Product ID or Name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="table-wrapper">

          <table>
            <thead>
              <tr>
                <th>Product ID</th>
                <th>Product Name</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Last Updated</th>
              </tr>
            </thead>

            <tbody>
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <tr key={item._id}>
                    <td>{item.product_id}</td>
                    <td>{item.product_name}</td>
                    <td>{item.current_stock}</td>
                    <td>{item.status}</td>

                    <td>
                      {item.last_updated
                        ? new Date(item.last_updated).toLocaleString()
                        : "—"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No products found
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

export default ProductPage;