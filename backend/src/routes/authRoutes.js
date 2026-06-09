const express = require("express");
const router = express.Router();
const { login } = require("../controllers/authController");
const { loginRules } = require("../validators/productValidators");
const handleValidation = require("../middleware/handleValidation");

router.post("/login", loginRules, handleValidation, login);

module.exports = router;
