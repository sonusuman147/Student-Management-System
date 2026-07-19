import React, { useEffect, useState } from "react";
import {
  fetchStudents,
  addStudent,
  updateStudentById,
  deleteStudentById,
} from "./api";

// The empty shape of the form - reused when clearing / resetting.
const emptyForm = {
  name: "",
  roll_number: "",
  department: "",
  age: "",
  email: "",
};

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [selectedId, setSelectedId] = useState(null); // id of student being edited
  const [message, setMessage] = useState(""); // simple status / error text
  const [loading, setLoading] = useState(false);

  // Load students once when the page first opens
  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      setLoading(true);
      const data = await fetchStudents();
      setStudents(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const clearForm = () => {
    setForm(emptyForm);
    setSelectedId(null);
    setMessage("");
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      if (!form.name || !form.roll_number || !form.department || !form.age || !form.email) {
        setMessage("Please fill in all fields.");
        return;
      }
      await addStudent(form);
      setMessage("Student added successfully.");
      clearForm();
      loadStudents();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!selectedId) {
      setMessage("Select a student from the table first (click Edit).");
      return;
    }
    try {
      await updateStudentById(selectedId, form);
      setMessage("Student updated successfully.");
      clearForm();
      loadStudents();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleDelete = async () => {
    if (!selectedId) {
      setMessage("Select a student from the table first (click Edit or Delete).");
      return;
    }
    try {
      await deleteStudentById(selectedId);
      setMessage("Student deleted successfully.");
      clearForm();
      loadStudents();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleEditClick = (student) => {
    setSelectedId(student.id);
    setForm({
      name: student.name,
      roll_number: student.roll_number,
      department: student.department,
      age: student.age,
      email: student.email,
    });
    setMessage(`Editing student #${student.id}`);
  };

  const handleDeleteClick = async (id) => {
    try {
      await deleteStudentById(id);
      setMessage("Student deleted successfully.");
      if (selectedId === id) {
        clearForm();
      }
      loadStudents();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="container">
      <h1>Student Management</h1>

      {message && <p className="message">{message}</p>}

      <form className="student-form">
        <div className="form-row">
          <label htmlFor="name">Student Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter student name"
          />
        </div>

        <div className="form-row">
          <label htmlFor="roll_number">Roll Number</label>
          <input
            id="roll_number"
            name="roll_number"
            type="text"
            value={form.roll_number}
            onChange={handleChange}
            placeholder="Enter roll number"
          />
        </div>

        <div className="form-row">
          <label htmlFor="department">Department</label>
          <input
            id="department"
            name="department"
            type="text"
            value={form.department}
            onChange={handleChange}
            placeholder="Enter department"
          />
        </div>

        <div className="form-row">
          <label htmlFor="age">Age</label>
          <input
            id="age"
            name="age"
            type="number"
            value={form.age}
            onChange={handleChange}
            placeholder="Enter age"
          />
        </div>

        <div className="form-row">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
        </div>

        <div className="button-row">
          <button type="button" onClick={handleAdd}>
            Add Student
          </button>
          <button type="button" onClick={handleUpdate}>
            Update Student
          </button>
          <button type="button" onClick={handleDelete}>
            Delete Student
          </button>
          <button type="button" onClick={clearForm}>
            Clear Form
          </button>
        </div>
      </form>

      <h2>Student List</h2>

      {loading ? (
        <p>Loading students...</p>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Roll Number</th>
              <th>Department</th>
              <th>Age</th>
              <th>Email</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="8">No students found.</td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.roll_number}</td>
                  <td>{student.department}</td>
                  <td>{student.age}</td>
                  <td>{student.email}</td>
                  <td>
                    <button type="button" onClick={() => handleEditClick(student)}>
                      Edit
                    </button>
                  </td>
                  <td>
                    <button type="button" onClick={() => handleDeleteClick(student.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
