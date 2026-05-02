const express = require("express");
const {
  registerUser,
  loginUser,
  logoutUser,
  registerInfo,
  loginInfo,
} = require("../controllers/authController");

const router = express.Router();

router.get("/register", registerInfo);
router.post("/register", registerUser);
router.get("/login", loginInfo);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

module.exports = router;
