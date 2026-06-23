import React from 'react';
import { useNavigate } from 'react-router-dom';
import JobCard from '../components/JobCard';
import { BookmarkX } from 'lucide-react';
import '../styles/SavedJobs.css';

const SavedJobs = ({ savedJobs, toggleSaveJob }) => {
  const navigate = useNavigate();

  return (
    <div className="saved-jobs-page container">
      <div className="saved-header">
        <h1 className="page-title">Saved Jobs</h1>
        <p className="page-subtitle">
          You have {savedJobs.length} saved {savedJobs.length === 1 ? 'job' : 'jobs'}.
        </p>
      </div>

      {savedJobs.length > 0 ? (
        <div className="jobs-grid">
          {savedJobs.map(job => (
            <JobCard 
              key={job.id} 
              job={job} 
              savedJobs={savedJobs}
              toggleSaveJob={toggleSaveJob}
            />
          ))}
        </div>
      ) : (
        <div className="empty-saved-state">
          <BookmarkX size={64} className="empty-icon" />
          <h2>No saved jobs yet</h2>
          <p>Jobs you save will appear here. Start browsing to find your next opportunity!</p>
          <button onClick={() => navigate('/jobs')} className="btn-primary mt-4">
            Browse Jobs
          </button>
        </div>
      )}
    </div>
  );
};

export default SavedJobs;
