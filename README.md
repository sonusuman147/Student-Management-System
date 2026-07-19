# Student Management System

A simple full-stack CRUD application for managing student records, built with:

- **Frontend:** React (Vite) + plain CSS
- **Backend:** Node.js + Express
- **Database:** PostgreSQL
- **Containerization:** Docker & Docker Compose

The app has a single page — **Student Management** — with a form to add/update/delete
students and a table showing all students.

---

## 1. Project Structure

```
student-management/
│
├── client/                  # React (Vite) frontend
│   ├── src/
│   │   ├── App.jsx          # Main Student Management page
│   │   ├── App.css          # Plain CSS styling
│   │   ├── api.js           # fetch() helpers for the backend API
│   │   └── main.jsx         # React entry point
│   ├── public/
│   ├── index.html
│   ├── Dockerfile
│   ├── vite.config.js
│   └── package.json
│
├── server/                  # Express backend
│   ├── routes/
│   │   └── students.js      # Route definitions
│   ├── controllers/
│   │   └── studentController.js  # CRUD logic
│   ├── db.js                # PostgreSQL connection (pg Pool)
│   ├── server.js            # App entry point
│   ├── Dockerfile
│   └── package.json
│
├── database/
│   └── init.sql             # Creates the "students" table on first run
│
├── docker-compose.yml
├── .env                      # Environment variables used by docker-compose
└── README.md
```

---

## 2. Installing Docker Desktop

You do **not** need to install PostgreSQL, Node.js, or React locally — everything
runs inside Docker containers. You only need Docker installed.

1. Download Docker Desktop for your OS:
   - Windows / Mac: https://www.docker.com/products/docker-desktop/
   - Linux: install `docker` and the `docker compose` plugin via your package manager
     (e.g. `sudo apt install docker.io docker-compose-plugin` on Ubuntu/Debian).
2. Install it and start Docker Desktop.
3. Confirm it's working by running:
   ```bash
   docker --version
   docker compose version
   ```

---

## 3. Running the Project

From the root of the project (the folder containing `docker-compose.yml`), run:

```bash
docker compose up --build
```

This single command will:

1. Pull the PostgreSQL image and start the `db` container, automatically running
   `database/init.sql` to create the `studentdb` database's `students` table
   (only on the very first run, when the data volume is empty).
2. Build and start the Express backend (`server` container) on port **5000**.
3. Build and start the React frontend (`client` container) on port **5173**.

Once everything is up, open your browser at:

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **PostgreSQL:** localhost:5432 (accessible with any Postgres client)

To stop the containers, press `Ctrl+C`, then run:

```bash
docker compose down
```

To stop the containers **and** delete the database volume (full reset, next start
will re-run `init.sql`):

```bash
docker compose down -v
```

---

## 4. Useful Docker Commands

| Command | Description |
|---|---|
| `docker compose up --build` | Build images and start all containers |
| `docker compose up -d` | Start containers in the background |
| `docker compose down` | Stop and remove containers |
| `docker compose down -v` | Stop containers and delete the database volume |
| `docker compose logs -f` | Follow logs from all containers |
| `docker compose logs -f server` | Follow logs from just the backend |
| `docker compose ps` | List running containers |
| `docker compose restart server` | Restart just the backend container |

---

## 5. Connecting to PostgreSQL

The database is exposed on `localhost:5432`. You can connect with `psql`, TablePlus,
DBeaver, pgAdmin, or any other Postgres client using the credentials in `.env`:

- **Host:** localhost
- **Port:** 5432
- **Database:** studentdb
- **User:** postgres
- **Password:** postgres

Example using `psql` (if installed locally) or via the running container:

```bash
docker exec -it student_db psql -U postgres -d studentdb
```

Then, inside `psql`:

```sql
SELECT * FROM students;
```

---

## 6. API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Body (JSON) |
|---|---|---|---|
| GET | `/students` | Get all students | — |
| POST | `/students` | Create a new student | `{ "name", "roll_number", "department", "age", "email" }` |
| PUT | `/students/:id` | Update a student by ID | `{ "name", "roll_number", "department", "age", "email" }` |
| DELETE | `/students/:id` | Delete a student by ID | — |

All endpoints return JSON. Errors are returned as `{ "error": "message" }` with an
appropriate HTTP status code (400, 404, or 500).

### Example requests

```bash
# Get all students
curl http://localhost:5000/students

# Add a student
curl -X POST http://localhost:5000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","roll_number":"R100","department":"CSE","age":21,"email":"john@example.com"}'

# Update a student
curl -X PUT http://localhost:5000/students/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","roll_number":"R100","department":"CSE","age":22,"email":"john@example.com"}'

# Delete a student
curl -X DELETE http://localhost:5000/students/1
```

---

## 7. Database Schema

Table: `students` (created automatically by `database/init.sql`)

| Column | Type | Notes |
|---|---|---|
| id | SERIAL PRIMARY KEY | Auto-incrementing ID |
| name | VARCHAR(100) | Student name |
| roll_number | VARCHAR(30) | Roll number |
| department | VARCHAR(100) | Department name |
| age | INTEGER | Student age |
| email | VARCHAR(100) | Email address |

---

## 8. How the Frontend Works

- `App.jsx` holds all state (the form fields and the list of students) using React's
  `useState`/`useEffect` — no Redux or other state library.
- `api.js` contains small `fetch()`-based helper functions for each API call.
- Clicking **Edit** on a table row loads that student's data into the form and
  remembers its ID, so **Update Student** and **Delete Student** know which record
  to act on.
- **Clear Form** resets the form and de-selects any student.
- Styling is plain CSS in `App.css` — no Tailwind, Bootstrap, or component libraries.

---

## 9. Screenshots

_Add screenshots of the running application here._

### Student Management Page
`(placeholder — add screenshot here)`

### Add Student
`(placeholder — add screenshot here)`

### Edit / Update Student
`(placeholder — add screenshot here)`

### Delete Student
`(placeholder — add screenshot here)`

---

## 10. Notes

- This project is intentionally minimal — no authentication, no routing, no
  extra pages. It's meant as a clean, beginner-friendly reference for a
  React + Express + PostgreSQL + Docker CRUD app.
- All environment variables used by Docker Compose live in `.env` at the project
  root. Feel free to change the ports or credentials there before running
  `docker compose up --build`.
