// routes/students.js
// Maps HTTP endpoints to controller functions.

const express = require("express");
const router = express.Router();

const {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

router.get("/", getAllStudents);       // GET    /students
router.post("/", createStudent);       // POST   /students
router.put("/:id", updateStudent);     // PUT    /students/:id
router.delete("/:id", deleteStudent);  // DELETE /students/:id

module.exports = router;
