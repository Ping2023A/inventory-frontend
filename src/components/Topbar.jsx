import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Topbar = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("supplierUser");

    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("User parse error:", error);
      }
    }
  }, []);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("supplierToken");
    localStorage.removeItem("supplierUser");

    setUser(null);

    navigate("/login");
  };

  return (
    <header className="topbar">

      <h1>Inventory System</h1>

      <div className="topbar-right">

        {user ? (
          <>
            <div className="admin">
              {user.name || user.email || "ADMIN"}
            </div>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="login-link"
          >
            Login
          </Link>
        )}

      </div>

    </header>
  );
};

export default Topbar;