require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const { connectRedis } = require("./config/redis");

const app = express();

// Middleware
app.use(express.json());
app.use(cors()); // Allow frontend connections

// Database Connections
connectDB();
connectRedis();

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use(require('./middleware/errorMiddleware').errorHandler)
app.use('/api/vehicles', require('./routes/vehicleRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
