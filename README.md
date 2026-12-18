# Employee Management System

A full-stack Employee Management System built using **Java, Spring Boot, React, and MySQL**.

This application helps manage employee information through a simple and user-friendly dashboard.

## 🚀 Technologies Used

### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- Bootstrap Icons
- Webpack

## ✨ Features

- View all employees
- Add new employees
- Update employee details
- Delete employee records
- Search employees
- Filter employees by department
- Dashboard with employee statistics
- REST API integration
- MySQL database integration

## 📸 Project Screenshot

![Employee Management System Dashboard](screenshots/dashboard.png)

## 📁 Project Structure

```text
employee-management-system/
│
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── mvnw
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── webpack.config.cjs
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/emimal-dev/employee-management-system.git
```

### 2. Backend Setup

- Open the backend folder in IntelliJ IDEA.
- Configure your MySQL database.
- Set the `DB_PASSWORD` environment variable with your MySQL password.
- Run the Spring Boot application.

Backend URL:

```text
http://localhost:8080
```

### 3. Frontend Setup

Open the frontend folder in VS Code terminal.

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

Frontend URL:

```text
http://localhost:5173
```

## 🗄️ Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE employee_management;
```

Configure the database credentials using environment variables.

## 👩‍💻 Author

**Emimal Merlin**

GitHub: [@emimal-dev](https://github.com/emimal-dev)

---

⭐ If you find this project useful, feel free to explore the repository!