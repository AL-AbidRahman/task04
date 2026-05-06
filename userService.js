const db = require("../config/db");


const getAllUsers = async () => {
  const [rows] = await db.query(
    "SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC"
  );
  return rows;
};


const getUserById = async (userId) => {
  const [rows] = await db.query(
    "SELECT id, name, email, role, created_at FROM users WHERE id = ?",
    [userId]
  );
  return rows[0] || null;
};


const deleteUser = async (userId) => {
  const [result] = await db.query("DELETE FROM users WHERE id = ?", [userId]);
  return result.affectedRows > 0;
};

module.exports = { getAllUsers, getUserById, deleteUser };
