const mongoose = require("mongoose");

const borrowSchema = new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,
    bookId: mongoose.Schema.Types.ObjectId,
    borrowDate: { type: Date, default: Date.now },
    returnDate: Date,
    status: {
        type: String,
        enum: ["borrowed", "returned"],
        default: "borrowed",
    },
});

module.exports = mongoose.model("Borrow", borrowSchema);