# Employee Management System

This is a simple Employee Management System built using React.  
The application allows users to manage employee records with basic CRUD operations and a clean, responsive interface.

The purpose of this project is to demonstrate core frontend concepts such as component-based design, state management using React hooks, and basic UI/UX practices using plain CSS.

---

## Project Description

The Employee Management System allows users to:
- View a list of employees
- Add new employees
- Edit existing employee details
- Delete employees with confirmation
- Search employees by name, role, or email

The application is built as a single-page React app with no backend. All data is handled on the client side.

---

## Features

- Create, Read, Update, and Delete (CRUD) employee records
- Real-time search and filtering
- Form validation with inline error messages
- Responsive design for desktop and mobile
- Persistent data storage using browser localStorage

---

## Tech Stack

- React (Functional Components)
- React Hooks (`useState`, `useEffect`)
- Vite (development and build tool)
- JavaScript (ES6+)
- Plain CSS (no UI frameworks)

---

## Project Structure

employee-management-system/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
├── main.jsx
├── App.jsx
├── styles/
│ └── styles.css
├── components/
│ ├── EmployeeList.jsx
│ ├── EmployeeForm.jsx
│ └── SearchBar.jsx
└── data/
└── employees.js


---

## Setup & Run Instructions

### Prerequisites
- Node.js (v16 or later)
- npm

### Steps to run locally

```bash
git clone <repository-url>
cd employee-management-system
npm install
npm run dev
After running the above commands, open your browser and navigate to:

http://localhost:5173
Bonus Features Implemented
localStorage persistence: Employee data is saved in the browser so changes remain after page refresh.

Search functionality: Employees can be filtered by name, role, or email in real time.

Form validation: Required fields (name and email) are validated with inline error messages.

Responsive UI: The layout adapts for mobile and desktop screens using plain CSS.

Notes
  This project does not use a backend or database.

     All data is managed in React state and persisted using localStorage.

    Styling is intentionally kept simple using plain CSS to focus on core React concepts.

Author:-
Harsha Vardhan