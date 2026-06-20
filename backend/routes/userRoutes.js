const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Register User
router.post("/register", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    res.json({
      message: "User Registered Successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Login User
router.post("/login", async (req, res) => {
  try {
    console.log(req.body);
    const { email, password } = req.body;

    const user = await User.findOne({
      email,
      password
    });

    if (user) {
      res.json({
        message: "Login Successful"
      });
    } else {
      res.status(401).json({
        message: "Invalid Email or Password"
      });
    }
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;