const db = require("../config/db");
const bcrypt = require("bcryptjs");

const SALT_ROUNDS = 12;

/**
 * @param {string} name
 * @param {string} email
 * @param {string} password
 * @param {string} role
 */

const registerUser = async (name, email, password, role = "user") => {
  const [existing] = await db.query(
    "SELECT id FROM users WHERE email = ? OR name = ?",
    [email, name]
  );

  if (existing.length > 0) {
    const err = new Error("Username or email already in use.");
    err.statusCode = 409;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  const [result] = await db.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, hashedPassword, role]
  );

  return { id: result.insertId, name, email, role };
};

/**
 * @param {string} email
 */

const findUserByEmail = async (email) => {
  const [rows] = await db.query(
    "SELECT id, name, email, password, role FROM users WHERE email = ?",
    [email]
  );
  return rows[0] || null;
};

const verifyPassword = async (plainPassword, hashedPassword) => {
  return bcrypt.compare(plainPassword, hashedPassword);
};

module.exports = { registerUser, findUserByEmail, verifyPassword };
