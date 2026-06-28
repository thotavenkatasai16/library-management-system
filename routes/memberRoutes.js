const express = require("express");
const router = express.Router();

const {
    getMembers,
    deleteMember,
    myBooks,
} = require("../controllers/memberController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// LIBRARIAN ONLY
router.get("/", authMiddleware, roleMiddleware("librarian"), getMembers);
router.delete("/:id", authMiddleware, roleMiddleware("librarian"), deleteMember);

// MEMBER ONLY
router.get("/me/books", authMiddleware, myBooks);

module.exports = router;