const express = require("express");
const dotenv = require("dotenv");
const cartRoutes = require("./routes/cartRoutes");

dotenv.config();

const app = express();

const connectDB = require("./config/db");


// DB Connect
connectDB();


// Middleware
app.use(express.json());


// Routes Import
const authRoutes = require("./routes/authRoutes");

const productRoutes = require("./routes/productRoutes");


// Routes
app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);


// Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});