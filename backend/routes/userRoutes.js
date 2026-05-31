const { protect, admin } = require("../middleware/authMiddleware");
const generateToken = require("../utils/generateToken");
const express = require("express");
const router = express.Router();
const User = require("../models/userModel");

// Register user
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ name, email, password });

   res.status(201).json({
  _id: user._id,
  name: user.name,
  email: user.email,
  token: generateToken(user._id),
});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login user
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
    res.json({
  _id: user._id,
  name: user.name,
  email: user.email,
  token: generateToken(user._id),
});
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.get("/profile", protect, async (req, res) => {
  res.json(req.user);
});
router.post("/logout", (req, res) => {
  res.json({ message: "User logged out" });
});
router.get("/admin", protect, admin, (req, res) => {
  res.json({
    message: "Welcome Admin 👑",
  });
});

module.exports = router;