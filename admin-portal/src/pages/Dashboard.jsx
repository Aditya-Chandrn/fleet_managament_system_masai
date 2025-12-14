import React from "react";

const Dashboard = () => {
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
        }}
      >
        <div
          style={{
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        >
          <h3>Total Vehicles</h3>
          <p>124</p>
        </div>
        <div
          style={{
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        >
          <h3>Total Drivers</h3>
          <p>45</p>
        </div>
        <div
          style={{
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        >
          <h3>Revenue</h3>
          <p>$12,450</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
