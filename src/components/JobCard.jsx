import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Briefcase, IndianRupee, Bookmark, BookmarkCheck } from 'lucide-react';
import '../styles/JobCard.css';

const JobCard = ({ job, toggleSaveJob, savedJobs, isFeatured = false }) => {
  const navigate = useNavigate();
  
  // Check if job is saved
  const isSaved = savedJobs?.some(saved => saved.id === job.id);

  const handleSave = (e) => {
    e.stopPropagation();
    if (toggleSaveJob) {
      toggleSaveJob(job);
    }
  };

  const handleCardClick = () => {
    navigate(`/jobs/${job.id}`);
  };

  return (
    <div className={`job-card ${isFeatured ? 'featured-card' : ''}`} onClick={handleCardClick}>
      <div className="job-card-header">
        <div className="company-logo">
          {job.company.charAt(0)}
        </div>
        <div className="job-basic-info">
          <h3 className="job-title">{job.title}</h3>
          <p className="company-name">{job.company}</p>
        </div>
        {toggleSaveJob && (
          <button 
            className="save-btn" 
            onClick={handleSave}
            title={isSaved ? "Remove from saved" : "Save job"}
            aria-label="Save job"
          >
            {isSaved ? <BookmarkCheck className="saved-icon" /> : <Bookmark className="bookmark-icon" />}
          </button>
        )}
      </div>

      <div className="job-details">
        <div className="detail-item">
          <MapPin size={16} className="detail-icon" />
          <span>{job.location}</span>
        </div>
        <div className="detail-item">
          <Briefcase size={16} className="detail-icon" />
          <span>{job.experience}</span>
        </div>
        <div className="detail-item">
          <IndianRupee size={16} className="detail-icon" />
          <span>{job.salary}</span>
        </div>
      </div>

      <div className="skills-container">
        {job.skills.map((skill, index) => (
          <span key={index} className="skill-tag">{skill}</span>
        ))}
      </div>

      <div className="job-card-footer">
        <button 
          className="btn-primary apply-btn" 
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/jobs/${job.id}`);
          }}
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default JobCard;
