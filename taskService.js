const db = require("../config/db");


const createTask = async ({ title, description, status = "pending", userId }) => {
  const [result] = await db.query(
    "INSERT INTO tasks (title, description, status, user_id) VALUES (?, ?, ?, ?)",
    [title, description || null, status, userId]
  );

  const [rows] = await db.query("SELECT * FROM tasks WHERE id = ?", [result.insertId]);
  return rows[0];
};


const getTasksByUser = async (userId, filters = {}) => {
  let query = "SELECT * FROM tasks WHERE user_id = ?";
  const params = [userId];

  if (filters.status) {
    query += " AND status = ?";
    params.push(filters.status);
  }

  query += " ORDER BY created_at DESC";

  const [rows] = await db.query(query, params);
  return rows;
};


const getAllTasks = async (filters = {}) => {
  let query = `
    SELECT 
      t.id, t.title, t.description, t.status, t.created_at,
      t.user_id,
      u.name AS owner_name,
      u.email AS owner_email
    FROM tasks t
    JOIN users u ON t.user_id = u.id
    WHERE 1=1
  `;
  const params = [];

  if (filters.status) {
    query += " AND t.status = ?";
    params.push(filters.status);
  }

  if (filters.userId) {
    query += " AND t.user_id = ?";
    params.push(filters.userId);
  }

  query += " ORDER BY t.created_at DESC";

  const [rows] = await db.query(query, params);
  return rows;
};


const getTaskById = async (taskId) => {
  const [rows] = await db.query("SELECT * FROM tasks WHERE id = ?", [taskId]);
  return rows[0] || null;
};


const updateTask = async (taskId, fields) => {
  const allowed = ["title", "description", "status"];
  const updates = [];
  const params = [];

  for (const key of allowed) {
    if (fields[key] !== undefined) {
      updates.push(`${key} = ?`);
      params.push(fields[key]);
    }
  }

  if (updates.length === 0) {
    const err = new Error("No valid fields provided to update.");
    err.statusCode = 400;
    throw err;
  }

  params.push(taskId);
  await db.query(`UPDATE tasks SET ${updates.join(", ")} WHERE id = ?`, params);

  const [rows] = await db.query("SELECT * FROM tasks WHERE id = ?", [taskId]);
  return rows[0];
};


const deleteTask = async (taskId) => {
  const [result] = await db.query("DELETE FROM tasks WHERE id = ?", [taskId]);
  return result.affectedRows > 0;
};

module.exports = {
  createTask,
  getTasksByUser,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
