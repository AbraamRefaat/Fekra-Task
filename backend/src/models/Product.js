const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, trim: true },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 0 },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

// Indexes to support the common query patterns (see QUERIES.md).
productSchema.index({ price: 1 });
productSchema.index({ category: 1, price: -1 });

module.exports = mongoose.model("Product", productSchema);
