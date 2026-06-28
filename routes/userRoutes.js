const express = require("express");
const router = express.Router();

const Borrow = require("../models/Borrow");
const Book = require("../models/Book");

const authMiddleware = require("../middleware/authMiddleware");


// ================= MY BORROW HISTORY =================
router.get("/my-borrows", authMiddleware, async (req, res) => {
    try {
        const history = await Borrow.find({ userId: req.user.id })
            .populate("bookId", "title author")
            .sort({ borrowDate: -1 });

        res.json({
            success: true,
            count: history.length,
            history,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;