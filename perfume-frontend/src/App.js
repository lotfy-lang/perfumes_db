import { Routes, Route, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import Admin from "./Admin";
import AdminLogin from "./AdminLogin"; // ✅ مهم جدًا

// 🧴 Store Page
function Store() {
  const [perfumes, setPerfumes] = useState([]);
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/perfumes")
      .then(res => setPerfumes(res.data));
  }, []);

  return (
    <div className="container mt-4">

      <h1 className="text-center mb-4">🧴 Perfume Store</h1>

      <div className="row mb-4">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Search perfume..."
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            placeholder="Min Price"
            onChange={e => setMinPrice(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            placeholder="Max Price"
            onChange={e => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      <div className="row">
        {perfumes
          .filter(p =>
            p.name.toLowerCase().includes(search.toLowerCase()) &&
            (minPrice === "" || p.price >= minPrice) &&
            (maxPrice === "" || p.price <= maxPrice)
          )
          .map(p => (
            <div className="col-md-4 mb-4" key={p.id}>
              <div className="card shadow">

                <img
                  src={p.image_url}
                  className="card-img-top"
                  style={{ height: "250px", objectFit: "cover" }}
                  alt={p.name}
                />

                <div className="card-body">
                  <h5>{p.name}</h5>
                  <p className="text-muted">{p.brand}</p>
                  <p>{p.description}</p>
                  <h4 className="text-success">${p.price}</h4>

                  <button className="btn btn-primary w-100">
                    🛒 Add to Cart
                  </button>
                </div>

              </div>
            </div>
          ))}
      </div>

    </div>
  );
}

export default function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
        <Link className="navbar-brand" to="/">Perfume Store</Link>

        <div className="navbar-nav">
          <Link className="nav-link" to="/">Store</Link>
          <Link className="nav-link" to="/admin">Admin</Link>
          <Link className="nav-link" to="/login">Login</Link>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Store />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<AdminLogin />} />
      </Routes>
    </>
  );
}
