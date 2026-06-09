const { validationResult } = require("express-validator");

// Runs after a chain of express-validator checks and returns 422 on errors.
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

module.exports = handleValidation;
