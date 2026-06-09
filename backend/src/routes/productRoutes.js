const express = require("express");
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const { authenticate, requireAdmin } = require("../middleware/auth");
const { productRules } = require("../validators/productValidators");
const handleValidation = require("../middleware/handleValidation");

// Public reads
router.get("/", getProducts);
router.get("/:id", getProductById);

// Admin-only writes (authenticate -> requireAdmin -> validate)
router.post(
  "/",
  authenticate,
  requireAdmin,
  productRules,
  handleValidation,
  createProduct
);
router.put(
  "/:id",
  authenticate,
  requireAdmin,
  productRules,
  handleValidation,
  updateProduct
);
router.delete("/:id", authenticate, requireAdmin, deleteProduct);

module.exports = router;
