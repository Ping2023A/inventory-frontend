import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SupplierAPI } from "../api/api";
import "../styles/LoginPage.css";

const LoginPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const res = await SupplierAPI.post("/api/auth/login", {
        email,
        password,
      });

      const token =
        res.data?.token ||
        res.data?.accessToken ||
        res.data?.data?.token;

      if (!token) {
        throw new Error("No token returned");
      }

      localStorage.setItem("supplierToken", token);

      localStorage.setItem(
        "supplierUser",
        JSON.stringify(
          res.data?.user ||
          res.data?.data?.user || {
            email,
          }
        )
      );

      navigate("/");

    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Login failed"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      {/* BACK BUTTON */}
      <button
        type="button"
        className="floating-back-btn"
        onClick={() => navigate("/")}
      >
        ← Back to Dashboard
      </button>

      <form
        className="login-card"
        onSubmit={handleLogin}
      >

        <h2>Supplier Login</h2>

        <p>
          Login first to access supplier data
        </p>

        {error && (
          <div className="login-error">
            {error}
          </div>
        )}

        <label>Email</label>

        <input
          type="email"
          placeholder="Enter supplier email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter supplier password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
        />

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Logging in..."
            : "Login"}
        </button>

      </form>

    </div>
  );
};

export default LoginPage;