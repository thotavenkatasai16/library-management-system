const express = require("express");
const router = express.Router();

const Book = require("../models/Book");
const Borrow = require("../models/Borrow");

const authMiddleware = require("../middleware/authMiddleware");


// ================= BORROW BOOK =================
router.post("/:bookId", authMiddleware, async (req, res) => {
    try {
        const book = await Book.findById(req.params.bookId);

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        if (book.stock < 1) {
            return res.status(400).json({ message: "Book not available" });
        }

        // reduce stock
        book.stock -= 1;
        await book.save();

        // create borrow record
        const borrow = await Borrow.create({
            userId: req.user.id,
            bookId: book._id,
        });

        res.json({
            success: true,
            message: "Book borrowed successfully",
            borrow,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= RETURN BOOK =================
router.post("/return/:borrowId", authMiddleware, async (req, res) => {
    try {
        const borrow = await Borrow.findById(req.params.borrowId);

        if (!borrow) {
            return res.status(404).json({ message: "Borrow record not found" });
        }

        if (borrow.returnDate) {
            return res.status(400).json({ message: "Book already returned" });
        }

        const book = await Book.findById(borrow.bookId);

        if (book) {
            book.stock += 1;
            await book.save();
        }

        borrow.returnDate = new Date();
        await borrow.save();

        res.json({
            success: true,
            message: "Book returned successfully",
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;