const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");

const User = require("../models/User");
const Book = require("../models/Book");
const Borrow = require("../models/Borrow");


// ================= ADMIN DASHBOARD =================
router.get(
    "/dashboard",
    authMiddleware,
    authorizeRole("librarian"),
    async (req, res) => {
        try {
            const totalUsers = await User.countDocuments();
            const totalBooks = await Book.countDocuments();
            const totalBorrows = await Borrow.countDocuments();

            const activeBorrows = await Borrow.countDocuments({
                returnDate: null,
            });

            res.json({
                success: true,
                data: {
                    totalUsers,
                    totalBooks,
                    totalBorrows,
                    activeBorrows,
                },
            });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
);

module.exports = router;