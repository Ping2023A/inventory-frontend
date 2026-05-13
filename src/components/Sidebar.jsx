import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="sidebar">

      <div className="logo">
        <h2>Inventory</h2>
      </div>

      <ul>

        <li className={location.pathname === "/" ? "active" : ""}>
          <Link to="/">DASHBOARD</Link>
        </li>

        <li className={location.pathname === "/products" ? "active" : ""}>
          <Link to="/products">PRODUCTS</Link>
        </li>

        <li className={location.pathname === "/suppliers" ? "active" : ""}>
          <Link to="/suppliers">SUPPLIERS</Link>
        </li>


      </ul>

    </aside>
  );
};

export default Sidebar;