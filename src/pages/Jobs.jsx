import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { jobs } from '../data/jobs';
import JobCard from '../components/JobCard';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import '../styles/Jobs.css';

const Jobs = ({ savedJobs, toggleSaveJob }) => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialSearch = searchParams.get('search') || '';

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [filters, setFilters] = useState({
    role: '',
    location: '',
    experience: ''
  });
  const [filteredJobs, setFilteredJobs] = useState(jobs);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate network request
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let result = jobs;

    // Search filter (title, company, skills)
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(job => 
        job.title.toLowerCase().includes(term) ||
        job.company.toLowerCase().includes(term) ||
        job.skills.some(skill => skill.toLowerCase().includes(term))
      );
    }

    // Role filter
    if (filters.role) {
      result = result.filter(job => job.title.includes(filters.role) || job.title === filters.role);
    }

    // Location filter
    if (filters.location) {
      result = result.filter(job => job.location === filters.location);
    }

    // Experience filter
    if (filters.experience) {
      result = result.filter(job => job.experience === filters.experience);
    }

    setFilteredJobs(result);
  }, [searchTerm, filters]);

  const clearFilters = () => {
    setFilters({
      role: '',
      location: '',
      experience: ''
    });
  };

  return (
    <div className="jobs-page container">
      <div className="jobs-header">
        <h1 className="page-title">Browse Jobs</h1>
        <p className="page-subtitle">Find the perfect job that matches your skills and experience.</p>
      </div>

      <div className="jobs-layout">
        <aside className="jobs-sidebar">
          <FilterPanel 
            filters={filters} 
            setFilters={setFilters} 
            clearFilters={clearFilters} 
          />
        </aside>

        <main className="jobs-content">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          
          <div className="jobs-meta">
            <span className="jobs-count">
              Showing <strong>{filteredJobs.length}</strong> {filteredJobs.length === 1 ? 'job' : 'jobs'}
            </span>
          </div>

          {isLoading ? (
            <div className="spinner-container">
              <div className="spinner"></div>
            </div>
          ) : filteredJobs.length > 0 ? (
            <div className="jobs-grid">
              {filteredJobs.map(job => (
                <JobCard 
                  key={job.id} 
                  job={job} 
                  savedJobs={savedJobs}
                  toggleSaveJob={toggleSaveJob}
                />
              ))}
            </div>
          ) : (
            <div className="no-jobs-found">
              <div className="no-jobs-content">
                <h3>No jobs found</h3>
                <p>Try adjusting your search or filters to find what you're looking for.</p>
                <button onClick={clearFilters} className="btn-outline mt-4">
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Jobs;
