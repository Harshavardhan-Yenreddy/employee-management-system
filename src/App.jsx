import { useState, useEffect } from 'react';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import SearchBar from './components/SearchBar';
import { initialEmployees } from './data/employees';

/**
 * Main App Component
 * 
 * Manages the entire Employee Management System:
 * - Stores all employees in state
 * - Handles CRUD operations (Create, Read, Update, Delete)
 * - Manages search/filter functionality
 * - Persists data to localStorage
 * - Controls form visibility
 */
function App() {
  // State for all employees
  const [employees, setEmployees] = useState([]);
  
  // State for search term
  const [searchTerm, setSearchTerm] = useState('');
  
  // State for showing/hiding the add/edit form
  const [showForm, setShowForm] = useState(false);
  
  // State for the employee being edited (null when adding new)
  const [editingEmployee, setEditingEmployee] = useState(null);
  
  // Initialize employees from localStorage or use initial data
  useEffect(() => {
    const storedEmployees = localStorage.getItem('employees');
    if (storedEmployees) {
      try {
        setEmployees(JSON.parse(storedEmployees));
      } catch (error) {
        console.error('Error parsing stored employees:', error);
        setEmployees(initialEmployees);
      }
    } else {
      setEmployees(initialEmployees);
    }
  }, []);
  
  // Save employees to localStorage whenever they change
  useEffect(() => {
    if (employees.length > 0) {
      localStorage.setItem('employees', JSON.stringify(employees));
    }
  }, [employees]);
  
  // Filter employees based on search term
  const filteredEmployees = employees.filter(employee => {
    const searchLower = searchTerm.toLowerCase();
    return (
      employee.name.toLowerCase().includes(searchLower) ||
      employee.role.toLowerCase().includes(searchLower) ||
      employee.email.toLowerCase().includes(searchLower)
    );
  });
  
  // CREATE: Add a new employee
  const handleAddEmployee = (formData) => {
    const newEmployee = {
      id: Date.now(), //  Using timestamp for simplicity since there is no backend
      ...formData
    };
    setEmployees(prev => [...prev, newEmployee]);
    setShowForm(false);
    setEditingEmployee(null);
  };
  
  // UPDATE: Update an existing employee
  const handleUpdateEmployee = (formData) => {
    setEmployees(prev => 
      prev.map(emp => 
        emp.id === editingEmployee.id 
          ? { ...emp, ...formData }
          : emp
      )
    );
    setShowForm(false);
    setEditingEmployee(null);
  };
  
  // Handle form submission (delegates to add or update)
  const handleFormSubmit = (formData) => {
    if (editingEmployee) {
      handleUpdateEmployee(formData);
    } else {
      handleAddEmployee(formData);
    }
  };
  
  // Open edit form with selected employee
  const handleEditClick = (employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };
  
  // DELETE: Remove an employee with confirmation
  const handleDeleteClick = (employee) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${employee.name}? This action cannot be undone.`
    );
    
    if (confirmed) {
      setEmployees(prev => 
        prev.filter(emp => emp.id !== employee.id)
      );
    }
  };
  
  // Cancel form (close it and reset editing state)
  const handleCancelForm = () => {
    setShowForm(false);
    setEditingEmployee(null);
  };
  
  // Open add employee form
  const handleAddClick = () => {
    setEditingEmployee(null);
    setShowForm(true);
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <h1 className="app-title">Employee Management System</h1>
        <p className="app-subtitle">Manage your team members efficiently</p>
      </header>
      
      <main className="app-main">
        {/* Add Employee Button (hidden when form is visible) */}
        {!showForm && (
          <div className="toolbar">
            <button onClick={handleAddClick} className="btn btn-primary btn-large">
              + Add New Employee
            </button>
          </div>
        )}
        
        {/* Employee Form (Add/Edit) */}
        {showForm && (
          <EmployeeForm
            employee={editingEmployee}
            onSubmit={handleFormSubmit}
            onCancel={handleCancelForm}
          />
        )}
        
        {/* Search Bar (hidden when form is visible) */}
        {!showForm && (
          <>
            <SearchBar 
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />
            
            {/* Employee Count */}
            <div className="employee-count">
              Showing <strong>{filteredEmployees.length}</strong> of {employees.length} employees
            </div>
            
            {/* Employee List */}
            <EmployeeList
              employees={filteredEmployees}
              onEdit={handleEditClick}
              onDelete={handleDeleteClick}
            />
          </>
        )}
      </main>
      
      {/* Footer */}
      <footer className="app-footer">
        <p>Employee Management System 2026</p>
      </footer>
    </div>
  );
}

export default App;