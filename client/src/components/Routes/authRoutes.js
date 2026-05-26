const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
// import controllers
const {
  registerController,
  loginController,
  currentUserController,
} = require("../controllers/authController");

// REGISTER
router.post("/register", registerController);

// LOGIN  ✅ THIS IS REQUIRED
router.post("/login", loginController);

// CURRENT USER
router.get("/current-user", authMiddleware, currentUserController);

module.exports = router;
