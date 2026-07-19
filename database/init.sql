-- init.sql
-- This script runs automatically the FIRST time the PostgreSQL container
-- starts with an empty data volume. It creates the "students" table
-- used by the Student Management System.

CREATE TABLE IF NOT EXISTS students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    roll_number VARCHAR(30) NOT NULL,
    department VARCHAR(100) NOT NULL,
    age INTEGER NOT NULL,
    email VARCHAR(100) NOT NULL
);

-- A couple of sample rows so the table isn't empty on first run.
INSERT INTO students (name, roll_number, department, age, email)
VALUES
    ('Aarav Sharma', 'R001', 'Computer Science', 20, 'aarav.sharma@example.com'),
    ('Priya Nair', 'R002', 'Electronics', 21, 'priya.nair@example.com')
ON CONFLICT DO NOTHING;
