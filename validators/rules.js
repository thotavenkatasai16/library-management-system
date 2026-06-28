const { check } = require("express-validator");

const registerValidation = [
    check("name").notEmpty().withMessage("Name required"),
    check("email").isEmail().withMessage("Invalid email"),
    check("password")
        .isLength({ min: 6 })
        .withMessage("Password too short"),
];

module.exports = { registerValidation };