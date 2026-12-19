# 🎓 EduManage – Student Management System

EduManage is a full-stack Student Management System developed using **Django REST Framework** and **React.js**. It provides a user-friendly dashboard to manage student records with complete CRUD functionality.

## 🚀 Features

- **Dashboard:** View student records and summary statistics.
- **Add Students:** Register new students with personal and academic details.
- **View Students:** Display student records in a structured table.
- **Edit Students:** Update existing student information.
- **Delete Students:** Remove student records with confirmation.
- **Search:** Search students by name, email, and roll number.
- **Filtering:** Filter students by department and status.
- **Pagination:** Display student records across multiple pages.
- **Django Admin:** Manage student records through the Django administration panel.

## 🛠️ Technologies Used

### Backend

- Python
- Django
- Django REST Framework
- SQLite
- django-filter
- django-cors-headers

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap 5
- Bootstrap Icons
- Axios
- Vite

### Tools

- Visual Studio Code
- Git and GitHub
- Postman

## 📁 Project Structure

```text
EduManage/
│
├── backend/
│   ├── student_management/
│   ├── students/
│   ├── manage.py
│   ├── requirements.txt
│   └── ...
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── StudentForm.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/pooja590/EduManage-Student-Management-System.git
```

```bash
cd EduManage-Student-Management-System
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Apply database migrations:

```bash
python manage.py migrate
```

Create an admin account:

```bash
python manage.py createsuperuser
```

Start the Django development server:

```bash
python manage.py runserver
```

Backend URL: `http://127.0.0.1:8000/`

API URL: `http://127.0.0.1:8000/api/students/`

Django Admin: `http://127.0.0.1:8000/admin/`

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173/`

## 🔗 REST API Endpoints

Base URL: `http://127.0.0.1:8000/api/`

| Method | Endpoint          | Description                |
| ------ | ----------------- | -------------------------- |
| GET    | `/students/`      | Retrieve all students      |
| POST   | `/students/`      | Add a new student          |
| GET    | `/students/{id}/` | Retrieve a student         |
| PUT    | `/students/{id}/` | Update a student           |
| PATCH  | `/students/{id}/` | Partially update a student |
| DELETE | `/students/{id}/` | Delete a student           |

### Search, Filtering and Pagination

Examples:

```text
/api/students/?search=Pooja
/api/students/?department=Computer%20Engineering
/api/students/?status=Active
/api/students/?page=2
```

## 👩‍🎓 Student Information

The system manages the following student details:

- Roll Number
- First Name
- Last Name
- Email
- Phone Number
- Department
- Gender
- Date of Birth
- Admission Date
- Address
- Student Status (Active/Inactive)

## 📸 Screenshots

Screenshots of the application dashboard and student management features will be added here.

## 🎯 Project Objective

The objective of EduManage is to develop a full-stack web application that simplifies student record management through REST APIs and an interactive React dashboard.

This project demonstrates practical knowledge of Django REST Framework, React.js, API integration, database operations, and full-stack web development.

## 👩‍💻 Developer

**Pooja Thorat**

- GitHub: [pooja590](https://github.com/pooja590)
- Project Repository: [EduManage – Student Management System](https://github.com/pooja590/EduManage-Student-Management-System)

---

⭐ If you find this project useful, feel free to explore the repository!
