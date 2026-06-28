const express = require("express");
const router = express.Router();

const Book = require("../models/Book");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");


// ================= ADD BOOK (Librarian only) =================
router.post(
    "/",
    authMiddleware,
    authorizeRole("librarian"),
    async (req, res) => {
        try {
            const book = await Book.create(req.body);

            res.json({
                success: true,
                book,
            });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
);


// ================= GET ALL BOOKS (Everyone logged in) =================
router.get("/", authMiddleware, async (req, res) => {
    try {
        const { search, author, page = 1, limit = 5 } = req.query;

        let query = {};

        // 🔍 SEARCH by title
        if (search) {
            query.title = { $regex: search, $options: "i" };
        }

        // ✍️ FILTER by author
        if (author) {
            query.author = { $regex: author, $options: "i" };
        }

        // 📄 PAGINATION
        const skip = (page - 1) * limit;

        const books = await Book.find(query)
            .skip(skip)
            .limit(Number(limit));

        const total = await Book.countDocuments(query);

        res.json({
            success: true,
            totalBooks: total,
            currentPage: Number(page),
            totalPages: Math.ceil(total / limit),
            books,
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ================= DELETE BOOK (Librarian only) =================
router.delete(
    "/:id",
    authMiddleware,
    authorizeRole("librarian"),
    async (req, res) => {
        try {
            await Book.findByIdAndDelete(req.params.id);

            res.json({
                success: true,
                message: "Book deleted",
            });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
);

module.exports = router;