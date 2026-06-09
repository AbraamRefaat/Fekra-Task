require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");
const Product = require("./models/Product");

// Seeds one admin user, one regular user, and a few products.
// Run with: npm run seed
const seed = async () => {
  await connectDB();

  await User.deleteMany({});
  await Product.deleteMany({});

  // Passwords are hashed by the pre-save hook.
  await User.create([
    { username: "admin", password: "admin123", role: "admin" },
    { username: "user", password: "user123", role: "user" },
  ]);

  await Product.create([
    { name: "Wireless Mouse", category: "Electronics", price: 25, quantity: 100 },
    { name: "Mechanical Keyboard", category: "Electronics", price: 80, quantity: 50 },
    { name: "USB-C Hub", category: "Electronics", price: 45, quantity: 75 },
    { name: "Desk Lamp", category: "Home", price: 30, quantity: 40 },
    { name: "Notebook", category: "Stationery", price: 5, quantity: 200 },
  ]);

  console.log("Seed complete. Login as admin/admin123 or user/user123.");
  await mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
