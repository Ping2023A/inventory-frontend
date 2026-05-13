import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import ProductPage from "./pages/ProductPage";
import SuppliersPage from "./pages/SuppliersPage";
import LoginPage from "./pages/LoginPage";

import "./styles/layout.css";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

function App() {
  return (
    <Routes>

      {/* LOGIN PAGE */}
      <Route path="/login" element={<LoginPage />} />

      {/* MAIN LAYOUT */}
      <Route
        path="*"
        element={
          <div className="app">

            <Sidebar />

            <div className="main-content">

              <Topbar />

              <div className="page-content">
                <Routes>
                  <Route path="/" element={<Dashboard />} />

                  <Route
                    path="/products"
                    element={<ProductPage />}
                  />

                  <Route
                    path="/suppliers"
                    element={<SuppliersPage />}
                  />
                </Routes>
              </div>

            </div>

          </div>
        }
      />

    </Routes>
  );
}

export default App;