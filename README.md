# Employee Management System (PERN Stack)

## 📌 Project Overview

The **Employee Management System** is a full-stack CRUD web application built using the **PERN Stack (PostgreSQL, Express.js, React.js, and Node.js)**. It allows users to manage employee records by adding, viewing, updating, and deleting employee information through a clean and responsive interface.

This project demonstrates REST API development, database integration, frontend-backend communication, and CRUD operations using modern web technologies.

---

## 🚀 Features

* ✅ Add Employee
* ✅ View All Employees
* ✅ Update Employee Details
* ✅ Delete Employee
* ✅ Responsive User Interface
* ✅ PostgreSQL Database Integration
* ✅ RESTful API
* ✅ Axios for API Communication
* ✅ Clean Project Structure

---

## 🛠 Tech Stack

### Frontend

* React.js
* Vite
* Axios
* CSS

### Backend

* Node.js
* Express.js

### Database

* PostgreSQL

---

## 📂 Project Structure

```text
employee-pern-project/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/employee-pern-project.git
```

### 2. Navigate to the project

```bash
cd employee-pern-project
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## 🔧 Configure Environment Variables

Create a `.env` file inside the `backend` folder.

```env
PORT=5000

DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=employe_crud
```

---

## ▶️ Run the Backend

```bash
cd backend
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

## ▶️ Run the Frontend

```bash
cd frontend
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## 📡 API Endpoints

| Method | Endpoint             | Description        |
| ------ | -------------------- | ------------------ |
| GET    | `/api/employees`     | Get all employees  |
| GET    | `/api/employees/:id` | Get employee by ID |
| POST   | `/api/employees`     | Add new employee   |
| PUT    | `/api/employees/:id` | Update employee    |
| DELETE | `/api/employees/:id` | Delete employee    |

---



## 👩‍💻 Author

**Komal Aadhude**

* B.Tech in Computer Science & Engineering

* Passionate about building scalable web applications

---

## 📜 License

This project is created for learning and portfolio purposes.
