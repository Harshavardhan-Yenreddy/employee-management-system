import React from 'react';

/**
 * EmployeeList Component
 * Displays all employees in a responsive table/card layout
 * Provides Edit and Delete actions for each employee
 * 
 * Props:
 * - employees: Array of employee objects to display
 * - onEdit: Function to handle edit action
 * - onDelete: Function to handle delete action
 */
const EmployeeList = ({ employees, onEdit, onDelete }) => {
  // Handle empty state
  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">👥</div>
        <h3>No employees found</h3>
        <p>Try adjusting your search or add a new employee</p>
      </div>
    );
  }

  return (
    <div className="employee-list-container">
      {/* Desktop Table View */}
      <div className="table-container">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>
                  <div className="employee-name">
                    <span className="avatar">
                      {employee.name.charAt(0).toUpperCase()}
                    </span>
                    <span>{employee.name}</span>
                  </div>
                </td>
                <td>
                  <span className="role-badge">{employee.role}</span>
                </td>
                <td>{employee.email}</td>
                <td>{employee.phone}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      onClick={() => onEdit(employee)}
                      className="btn btn-edit"
                      aria-label={`Edit ${employee.name}`}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(employee)}
                      className="btn btn-danger"
                      aria-label={`Delete ${employee.name}`}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="cards-container">
        {employees.map((employee) => (
          <div key={employee.id} className="employee-card">
            <div className="card-header">
              <span className="avatar-large">
                {employee.name.charAt(0).toUpperCase()}
              </span>
              <div className="card-info">
                <h3>{employee.name}</h3>
                <span className="role-badge">{employee.role}</span>
              </div>
            </div>
            <div className="card-body">
              <div className="card-detail">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{employee.email}</span>
              </div>
              <div className="card-detail">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{employee.phone}</span>
              </div>
            </div>
            <div className="card-actions">
              <button
                onClick={() => onEdit(employee)}
                className="btn btn-edit btn-full"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(employee)}
                className="btn btn-danger btn-full"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeList;