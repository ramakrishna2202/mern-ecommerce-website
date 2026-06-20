const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Product Routes
const productRoutes = require("./routes/productRoutes");

// User Routes
const userRoutes = require("./routes/userRoutes");

// Order Routes
const orderRoutes = require("./routes/orderRoutes");

// API Routes
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Ecommerce Backend Running");
});

app.listen(process.env.PORT, () => {
  console.log("Server Running on Port 5000");
});