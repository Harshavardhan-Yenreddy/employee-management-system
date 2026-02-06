import React, { useState, useEffect } from 'react';

/**
 * EmployeeForm Component
 * Reusable form for creating new employees or editing existing ones
 * Includes validation for required fields (name and email)
 * 
 * Props:
 * - employee: Employee object to edit (null for new employee)
 * - onSubmit: Function to handle form submission
 * - onCancel: Function to handle form cancellation
 */
const EmployeeForm = ({ employee, onSubmit, onCancel }) => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    email: '',
    phone: ''
  });
  
  // Validation errors state
  const [errors, setErrors] = useState({});
  
  // Populate form when editing an existing employee
  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name || '',
        role: employee.role || '',
        email: employee.email || '',
        phone: employee.phone || ''
      });
    }
  }, [employee]);
  
  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  
  // Validate form fields
  const validate = () => {
    const newErrors = {};
    
    // Name is required
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    // Email is required and must be valid format
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      onSubmit(formData);
      
      // Reset form if adding new employee
      if (!employee) {
        setFormData({
          name: '',
          role: '',
          email: '',
          phone: ''
        });
      }
    }
  };
  
  return (
    <div className="form-container">
      <h2 className="form-title">
        {employee ? 'Edit Employee' : 'Add New Employee'}
      </h2>
      
      <form onSubmit={handleSubmit} className="employee-form">
        {/* Name Field */}
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Name <span className="required">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`form-input ${errors.name ? 'error' : ''}`}
            placeholder="John Doe"
          />
          {errors.name && (
            <span className="error-message">{errors.name}</span>
          )}
        </div>
        
        {/* Role Field */}
        <div className="form-group">
          <label htmlFor="role" className="form-label">
            Role
          </label>
          <input
            type="text"
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="form-input"
            placeholder="Software Engineer"
          />
        </div>
        
        {/* Email Field */}
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email <span className="required">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`form-input ${errors.email ? 'error' : ''}`}
            placeholder="john.doe@company.com"
          />
          {errors.email && (
            <span className="error-message">{errors.email}</span>
          )}
        </div>
        
        {/* Phone Field */}
        <div className="form-group">
          <label htmlFor="phone" className="form-label">
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="form-input"
            placeholder="+1 (555) 123-4567"
          />
        </div>
        
        {/* Form Actions */}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {employee ? 'Update Employee' : 'Add Employee'}
          </button>
          <button type="button" onClick={onCancel} className="btn btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;