// studentController.js
// Contains the actual logic for each student-related API endpoint.
// Keeping this separate from routes.js keeps things easy to read.

const pool = require("../db");

// GET /students -> return every student, newest first is not needed,
// so we just order by id for a stable, predictable table.
const getAllStudents = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM students ORDER BY id ASC");
    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error fetching students:", error.message);
    res.status(500).json({ error: "Failed to fetch students" });
  }
};

// POST /students -> create a new student
const createStudent = async (req, res) => {
  const { name, roll_number, department, age, email } = req.body;

  // Basic validation - keep it simple, just make sure nothing is missing.
  if (!name || !roll_number || !department || !age || !email) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO students (name, roll_number, department, age, email)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [name, roll_number, department, age, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error creating student:", error.message);
    res.status(500).json({ error: "Failed to create student" });
  }
};

// PUT /students/:id -> update an existing student
const updateStudent = async (req, res) => {
  const { id } = req.params;
  const { name, roll_number, department, age, email } = req.body;

  if (!name || !roll_number || !department || !age || !email) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const result = await pool.query(
      `UPDATE students
       SET name = $1, roll_number = $2, department = $3, age = $4, email = $5
       WHERE id = $6 RETURNING *`,
      [name, roll_number, department, age, email, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Error updating student:", error.message);
    res.status(500).json({ error: "Failed to update student" });
  }
};

// DELETE /students/:id -> remove a student
const deleteStudent = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "DELETE FROM students WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.status(200).json({ message: "Student deleted successfully" });
  } catch (error) {
    console.error("Error deleting student:", error.message);
    res.status(500).json({ error: "Failed to delete student" });
  }
};

module.exports = {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
};
