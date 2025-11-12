import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <header className="navbar-custom">
      <div className="container d-flex align-items-center justify-content-between">
        <Link to="/" className="text-decoration-none" style={{ color: "#fff" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{
              width: 36, height: 36, borderRadius: 8, background: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#ff9800", fontWeight: 700, fontSize: 18
            }}>🐾</div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 18 }}>
              Pet Store Admin
            </div>
          </div>
        </Link>

        <nav>
          <ul className="navbar-nav d-flex flex-row align-items-center" style={{ gap: 8 }}>
            <li>
              <Link to="/" className="btn btn-sm btn-outline-light" aria-current={location.pathname === "/"}>
                Pets
              </Link>
            </li>
            <li>
              <Link to="/add" className="btn btn-sm btn-light">
                + Add Pet
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
