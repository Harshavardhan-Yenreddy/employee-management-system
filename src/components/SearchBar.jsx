import React from 'react';

/**
 * SearchBar Component
 * Provides a search input to filter employees by name, role, or email
 * 
 * Props:
 * - searchTerm: Current search value
 * - onSearchChange: Function to handle search input changes
 */
const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="Search by name, role, or email..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <span className="search-icon">🔍</span>
    </div>
  );
};

export default SearchBar;