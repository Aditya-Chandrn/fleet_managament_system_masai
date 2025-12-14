const Vehicle = require("../models/Vehicle");

// @desc    Get vehicles for the logged-in owner
// @route   GET /api/vehicles/my-vehicles
// @access  Private (Owner)
const getMyVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find({
      owner: req.user.id,
      status: { $ne: "archived" },
    });
    res.status(200).json(vehicles);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Add a new vehicle
// @route   POST /api/vehicles
// @access  Private (Owner)
const addVehicle = async (req, res) => {
  try {
    const { model, plateNumber, pricePerKm } = req.body;

    if (!model || !plateNumber || !pricePerKm) {
      res.status(400);
      throw new Error("Please add all fields");
    }

    const vehicle = await Vehicle.create({
      owner: req.user.id, // Set from JWT
      model,
      plateNumber,
      pricePerKm,
    });

    res.status(201).json(vehicle);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Soft Delete a vehicle (Archive)
// @route   DELETE /api/vehicles/:id
// @access  Private (Owner/Admin)
const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      res.status(404);
      throw new Error("Vehicle not found");
    }

    // Ensure user owns the vehicle
    if (vehicle.owner.toString() !== req.user.id && req.user.role !== "admin") {
      res.status(401);
      throw new Error("User not authorized");
    }

    // SOFT DELETE implementation
    vehicle.status = "archived";
    await vehicle.save();

    res.status(200).json({ id: req.params.id, message: "Vehicle archived" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getMyVehicles, addVehicle, deleteVehicle };
