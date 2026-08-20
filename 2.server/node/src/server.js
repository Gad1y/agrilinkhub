const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./middleware/routes/auth");
const productRoutes = require("./middleware/routes/products");
const marketRoutes = require("./middleware/routes/market");
const inquiryRoutes = require("./middleware/routes/inquiries");
const adminRoutes = require("./middleware/routes/admin");

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to AgriLink Hub API",
        status: "running"
    });
});

app.get("/api/health", (req, res) => {
    res.json({
        ok: true,
        service: "AgriLink Hub API"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/market", marketRoutes);
app.use("/api/inquiries", inquiryRoutes);
app.use("/api/admin", adminRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`AgriLink Hub API running on http://localhost:${PORT}`);
});