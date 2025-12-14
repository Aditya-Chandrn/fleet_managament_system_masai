import React, { useState } from "react";
import VehicleList from "@/components/VehicleList";

const Vehicles = () => {
  // Mock data for initial setup
  const [vehicles, setVehicles] = useState([
    {
      id: 1,
      model: "Toyota Camry",
      plate: "ABC-123",
      status: "active",
      revenue: 500,
    },
    {
      id: 2,
      model: "Honda Civic",
      plate: "XYZ-789",
      status: "active",
      revenue: 300,
    },
    {
      id: 3,
      model: "Ford Transit",
      plate: "BUS-001",
      status: "maintenance",
      revenue: 1000,
    },
  ]);

  return (
    <div>
      <h1>Vehicle Management</h1>
      <VehicleList vehicles={vehicles} />
    </div>
  );
};

export default Vehicles;
