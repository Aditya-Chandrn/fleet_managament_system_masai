import React, { useMemo, useCallback } from "react";

// 1. React.memo for pure components [cite: 102]
const VehicleItem = React.memo(({ vehicle, onDelete }) => {
  console.log(`Rendering ${vehicle.model}`); // Verify optimization in console
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>
        {vehicle.model} - {vehicle.plate}
      </h3>
      <button onClick={() => onDelete(vehicle.id)}>Soft Delete</button>
    </div>
  );
});

const VehicleList = ({ vehicles }) => {
  // 2. useMemo for expensive calculations [cite: 103]
  const activeCount = useMemo(() => {
    console.log("Calculating active vehicles...");
    return vehicles.filter((v) => v.status === "active").length;
  }, [vehicles]);

  // 3. useCallback for handler functions [cite: 104]
  const handleDelete = useCallback((id) => {
    console.log(`Deleting ID: ${id}`);
    // Call API to soft delete here
  }, []);

  return (
    <div>
      <h2>Active Vehicles: {activeCount}</h2>
      {vehicles.map((vehicle) => (
        <VehicleItem
          key={vehicle.id}
          vehicle={vehicle}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default VehicleList;
