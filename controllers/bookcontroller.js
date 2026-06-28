const Book = require("../models/Book");
const Borrow = require("../models/Borrow");

// BORROW BOOK
const borrowBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found",
            });
        }

        // check availability
        if (book.availableQuantity <= 0) {
            return res.status(400).json({
                success: false,
                message: "Book is currently unavailable",
            });
        }

        // prevent duplicate borrow
        const alreadyBorrowed = await Borrow.findOne({
            userId: req.user.id,
            bookId: book._id,
            status: "borrowed",
        });

        if (alreadyBorrowed) {
            return res.status(409).json({
                success: false,
                message: "You already borrowed this book",
            });
        }

        // create borrow record
        await Borrow.create({
            userId: req.user.id,
            bookId: book._id,
            status: "borrowed",
        });

        // decrease quantity
        book.availableQuantity -= 1;
        await book.save();

        res.json({
            success: true,
            message: "Book borrowed successfully",
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

const returnBook = async (req, res) => {
    try {
        const borrow = await Borrow.findOne({
            userId: req.user.id,
            bookId: req.params.id,
            status: "borrowed",
        });

        if (!borrow) {
            return res.status(404).json({
                success: false,
                message: "Borrow record not found",
            });
        }

        // update borrow record
        borrow.status = "returned";
        borrow.returnDate = new Date();
        await borrow.save();

        // increase book quantity
        const book = await Book.findById(req.params.id);
        if (book) {
            book.availableQuantity += 1;
            await book.save();
        }

        res.json({
            success: true,
            message: "Book returned successfully",
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }


module.exports = { borrowBook, returnBook };

