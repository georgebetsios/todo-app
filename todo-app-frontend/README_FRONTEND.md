
# ToDo App - Frontend

This is the **frontend** of the ToDo App project. It is built using **React** and communicates with a Node.js/Express backend and a MySQL database.

## 🚀 Features

- User registration and login (with JWT authentication)
- Create, update, delete and list personal tasks
- Tasks are user-specific
- Responsive design and user-friendly interface
- Communication with backend via Axios
- Error handling and form validation

## 🛠 Technologies Used

- React
- Axios
- React Router
- CSS Modules or external CSS
- dotenv

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/todo-app.git
cd todo-app/todo-app-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Create a `.env` file in the root of the `todo-app-frontend` folder with:

```
PORT=3001
REACT_APP_API_URL=http://localhost:3000
```

> Make sure the backend server is running on port 3000.

### 4. Run the Frontend

```bash
npm start
```

The app will be running on [http://localhost:3001](http://localhost:3001).

## Screenshots

Click [here](screenshots/) to open the screenshots folder.

### Home Page
![Home Page](screenshots/homePage.png)

### Login Page
![Login Page](screenshots/login.png)

### Task List
![Task List](screenshots/createTask.png)

## 📁 Folder Structure

```
todo-app-frontend/
├── public/
├── src/
│   ├── components/
│   ├── services/
│   ├── styles/
│   ├── App.js
│   ├── index.js
│   └── ...
├── .env
├── .gitignore
└── README.md
```

## Notes

- Make sure your backend is configured correctly and the database is running.
