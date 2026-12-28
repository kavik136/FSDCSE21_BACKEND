# Experiment 10 — Student Management API (Express + MongoDB)

A clean, GitHub-ready REST API project built with Node.js, Express, and Mongoose.

## Folder Structure

```text
Experiment-10-GitHub-Ready-Project/
├── src/
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── studentRoutes.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Setup & Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and set your `MONGO_URI`.
3. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Health check |
| `POST` | `/students` | Add a new student |
| `GET` | `/students` | Retrieve all students |
| `PUT` | `/students/:id` | Update a student by ID |
| `DELETE` | `/students/:id` | Delete a student by ID |
