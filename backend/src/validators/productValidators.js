const { body } = require("express-validator");

// Validation rules for creating/updating a product.
const productRules = [
  body("name").notEmpty().withMessage("name is required").trim(),
  body("category")
    .optional()
    .isString()
    .withMessage("category must be a string")
    .trim(),
  body("price")
    .notEmpty()
    .withMessage("price is required")
    .isFloat({ gt: 0 })
    .withMessage("price must be a positive number"),
  body("quantity")
    .notEmpty()
    .withMessage("quantity is required")
    .isInt({ min: 0 })
    .withMessage("quantity must be a non-negative integer"),
];

const loginRules = [
  body("username").notEmpty().withMessage("username is required").trim(),
  body("password").notEmpty().withMessage("password is required"),
];

module.exports = { productRules, loginRules };
