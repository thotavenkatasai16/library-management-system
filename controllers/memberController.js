const User = require("../models/User");

// GET ALL MEMBERS
const getMembers = async (req, res) => {
    try {
        const members = await User.find({ role: "member" }).select("-password");

        res.json({
            success: true,
            members,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};


const deleteMember = async (req, res) => {
    try {
        const member = await User.findByIdAndDelete(req.params.id);

        if (!member) {
            return res.status(404).json({
                success: false,
                message: "Member not found",
            });
        }

        res.json({
            success: true,
            message: "Member deleted successfully",
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

const Borrow = require("../models/Borrow");

// MY BORROWED BOOKS
const myBooks = async (req, res) => {
    try {
        const books = await Borrow.find({
            userId: req.user.id,
        }).populate("bookId");

        res.json({
            success: true,
            books,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

module.exports = {
    getMembers,
    deleteMember,
    myBooks,
};