const express = require("express");
const router = express.Router();

const register = require("../controllers/register");
const login = require("../controllers/login");
const logout = require("../controllers/logout");
const getMe = require("../controllers/me");
const authenticate = require("../middleware/authenticate");

router.post("/register", register);

router.post("/login", login);

router.post("/logout", authenticate, logout);

router.get("/me", authenticate, getMe);

module.exports = router;
