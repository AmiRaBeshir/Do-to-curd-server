const express = require("express");
const router = express.Router();
console.log("AUTH ROUTE LOADED");
const { login, register } = require("../controllers/authController");

router.post("/login", login);
router.post("/register", register);

module.exports = router;
