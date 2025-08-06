# ToDo App – Backend

This is the **backend** part of the ToDo App project. It provides a RESTful API for user authentication (register/login) and task management (CRUD operations), using **Node.js**, **Express**, and a **MySQL** database.

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- MySQL
- dotenv
- bcrypt
- jsonwebtoken
- cors
- body-parser

---

## 📁 Project Structure

```
todo-app-backend/
│
├── controllers/       # Logic for authentication and task actions
├── middleware/        # Custom middleware (auth, error handling)
├── models/            # Database connection
├── routes/            # Route definitions
├── .env               # Environment variables
├── server.js          # Main entry point
└── package.json       # Dependencies and scripts
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root of the backend folder with the following keys:

```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourPassword
DB_NAME=todo_app
DB_PORT=3306
JWT_SECRET=yourSecretKey
```

---

## 🚀 How to Run the Backend

1. Navigate to the backend folder:

```bash
cd todo-app-backend
```

2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
node server.js
```

You should see:

```
Server running on port 3000
Connected to MySQL
```

Make sure your MySQL server is running and that the credentials match the `.env` file.

---

## 🗃️ Database

- You need to have a local MySQL server running (e.g. using MySQL Workbench).
- The data is stored locally in a database called `todo_app`.
- You can create the necessary tables manually or by running a migration SQL script.

---

## 🧪 API Endpoints

### Auth

- `POST /register` → Register a new user
- `POST /login` → Login and receive a JWT token

### Tasks

- `GET /tasks` → Get all tasks for the logged-in user
- `POST /tasks` → Create a new task
- `PUT /tasks/:id` → Update a task
- `DELETE /tasks/:id` → Delete a task

All task routes require authentication via a Bearer token in the headers.

---

## 📦 Sample Request Headers

```
Authorization: Bearer your_jwt_token
Content-Type: application/json
```

---

## 📷 Screenshots

See the `screenshots/` folder inside the frontend project for example usage.
