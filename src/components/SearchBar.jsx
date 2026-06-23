import React from 'react';
import { Search } from 'lucide-react';
import '../styles/Filter.css'; // Shared CSS for filters and search

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="search-bar-container">
      <div className="search-input-wrapper list-search">
        <Search className="search-icon" size={20} />
        <input 
          type="text" 
          placeholder="Search by job title, company, or skills..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
    </div>
  );
};

export default SearchBar;
