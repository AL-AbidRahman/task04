const express = require("express");
const router = express.Router();

const { getAllUsers, getUser, deleteUser } = require("../controllers/adminUsers");
const authenticate = require("../middleware/authenticate");
const authorize = require("../middleware/authorize");

router.use(authenticate, authorize("admin"));


router.get("/users", getAllUsers);
router.get("/users/:id", getUser);
router.delete("/users/:id", deleteUser);

module.exports = router;
