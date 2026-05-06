const jwt = require("jsonwebtoken");
const { registerUser } = require("../services/authService");
require("dotenv").config();

const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "name, email, and password are required.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters.",
      });
    }

    const validRoles = ["user", "admin"];
    const assignedRole = validRoles.includes(role) ? role : "user";

    const newUser = await registerUser(name, email, password, assignedRole);

    const token = jwt.sign(
      { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );

    return res.status(201).json({
      success: true,
      message: "User registered successfully.",
      data: {
        user: newUser,
        token,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = register;
