import React from 'react';
import '../styles/Filter.css';

const FilterPanel = ({ filters, setFilters, clearFilters }) => {
  const handleFilterChange = (category, value) => {
    setFilters(prev => ({
      ...prev,
      [category]: value
    }));
  };

  const roles = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Java Developer",
    "Python Developer"
  ];

  const locations = [
    "Chennai",
    "Bangalore",
    "Hyderabad",
    "Coimbatore",
    "Pune"
  ];

  const experiences = [
    "Fresher",
    "1-3 Years",
    "3-5 Years"
  ];

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3>Filters</h3>
        <button onClick={clearFilters} className="clear-btn">Clear All</button>
      </div>

      <div className="filter-group">
        <h4 className="filter-title">Role</h4>
        <div className="filter-options">
          {roles.map(role => (
            <label key={role} className="filter-label">
              <input 
                type="radio" 
                name="role" 
                value={role}
                checked={filters.role === role}
                onChange={() => handleFilterChange('role', role)}
              />
              <span className="filter-text">{role}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4 className="filter-title">Location</h4>
        <div className="filter-options">
          {locations.map(location => (
            <label key={location} className="filter-label">
              <input 
                type="radio" 
                name="location" 
                value={location}
                checked={filters.location === location}
                onChange={() => handleFilterChange('location', location)}
              />
              <span className="filter-text">{location}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4 className="filter-title">Experience</h4>
        <div className="filter-options">
          {experiences.map(exp => (
            <label key={exp} className="filter-label">
              <input 
                type="radio" 
                name="experience" 
                value={exp}
                checked={filters.experience === exp}
                onChange={() => handleFilterChange('experience', exp)}
              />
              <span className="filter-text">{exp}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
