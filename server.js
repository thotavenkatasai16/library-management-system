const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

// ================= CREATE APP FIRST =================
const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// ================= DB =================
const connectDB = require("./config/db");
connectDB();

// ================= ROUTES =================
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");
const borrowRoutes = require("./routes/borrowRoutes");
const memberRoutes = require("./routes/memberRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");

// ================= USE ROUTES =================
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/borrow", borrowRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);

// ================= CONTROLLERS / MIDDLEWARE =================
const authMiddleware = require("./middleware/authMiddleware");
const authorizeRole = require("./middleware/roleMiddleware");

// ================= TEST ROUTES =================
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Library Management System API Running...",
    });
});

app.get("/api/profile", authMiddleware, (req, res) => {
    res.json({
        success: true,
        user: req.user,
    });
});

app.get(
    "/api/librarian",
    authMiddleware,
    authorizeRole("librarian"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome Librarian",
        });
    }
);

// ================= START SERVER =================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});