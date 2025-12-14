const mongoose = require("mongoose");

const vehicleSchema = mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    model: { type: String, required: true },
    plateNumber: { type: String, required: true, unique: true },
    status: {
      type: String,
      enum: ["active", "maintenance", "booked", "archived"], // Soft delete support
      default: "active",
    },
    pricePerKm: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vehicle", vehicleSchema);
