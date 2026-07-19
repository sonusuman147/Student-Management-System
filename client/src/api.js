// api.js
// Small helper functions that wrap fetch() calls to the Express backend.
// Keeping these in one file makes App.jsx easier to read.

const API_URL = "http://localhost:5000/students";

// Fetch all students
export async function fetchStudents() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }
  return response.json();
}

// Create a new student
export async function addStudent(student) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || "Failed to add student");
  }
  return response.json();
}

// Update an existing student
export async function updateStudentById(id, student) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || "Failed to update student");
  }
  return response.json();
}

// Delete a student
export async function deleteStudentById(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || "Failed to delete student");
  }
  return response.json();
}
