require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// DB Connect
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB is now Connected ✅"))
.catch((err) => console.log("DB Error ❌", err));

// Routes
app.use("/api", employeeRoutes);

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});