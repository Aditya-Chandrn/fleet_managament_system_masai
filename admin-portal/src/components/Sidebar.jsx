import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside
      style={{
        width: "250px",
        background: "#1f2937",
        color: "#fff",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          padding: "20px",
          fontSize: "1.5rem",
          fontWeight: "bold",
          borderBottom: "1px solid #374151",
        }}
      >
        Admin Portal
      </div>
      <nav style={{ flex: 1, padding: "20px" }}>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ marginBottom: "15px" }}>
            <Link
              to="/"
              style={{
                color: "#d1d5db",
                textDecoration: "none",
                fontSize: "1.1rem",
              }}
            >
              Dashboard
            </Link>
          </li>
          <li style={{ marginBottom: "15px" }}>
            <Link
              to="/vehicles"
              style={{
                color: "#d1d5db",
                textDecoration: "none",
                fontSize: "1.1rem",
              }}
            >
              Manage Vehicles
            </Link>
          </li>
          <li style={{ marginBottom: "15px" }}>
            <Link
              to="/drivers"
              style={{
                color: "#d1d5db",
                textDecoration: "none",
                fontSize: "1.1rem",
              }}
            >
              Manage Drivers
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
