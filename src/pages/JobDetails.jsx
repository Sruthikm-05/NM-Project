import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jobs } from '../data/jobs';
import { MapPin, Briefcase, IndianRupee, ArrowLeft, Bookmark, BookmarkCheck, CheckCircle } from 'lucide-react';
import '../styles/JobDetails.css';

const JobDetails = ({ savedJobs, toggleSaveJob }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [hasApplied, setHasApplied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch
    setIsLoading(true);
    const timer = setTimeout(() => {
      const foundJob = jobs.find(j => j.id === parseInt(id));
      setJob(foundJob);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [id]);

  if (isLoading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="container job-not-found">
        <h2>Job Not Found</h2>
        <p>The job you are looking for does not exist or has been removed.</p>
        <button onClick={() => navigate('/jobs')} className="btn-primary mt-4">Back to Jobs</button>
      </div>
    );
  }

  const isSaved = savedJobs?.some(saved => saved.id === job.id);

  const handleApply = () => {
    setHasApplied(true);
    setTimeout(() => {
      alert(`Successfully applied for ${job.title} at ${job.company}!`);
    }, 500);
  };

  return (
    <div className="container job-details-page">
      <button onClick={() => navigate(-1)} className="back-btn btn-outline">
        <ArrowLeft size={16} /> Back
      </button>

      <div className="job-details-layout">
        <div className="job-main-content">
          <div className="job-details-header card-style">
            <div className="header-top">
              <div className="company-logo-large">
                {job.company.charAt(0)}
              </div>
              <div className="job-title-wrapper">
                <h1 className="job-title-large">{job.title}</h1>
                <p className="company-name-large">{job.company}</p>
              </div>
              <div className="header-actions">
                <button 
                  className={`save-btn-large ${isSaved ? 'saved' : ''}`}
                  onClick={() => toggleSaveJob(job)}
                >
                  {isSaved ? (
                    <><BookmarkCheck size={20} /> Saved</>
                  ) : (
                    <><Bookmark size={20} /> Save Job</>
                  )}
                </button>
              </div>
            </div>

            <div className="job-highlights">
              <div className="highlight-item">
                <MapPin className="highlight-icon" />
                <div>
                  <span className="highlight-label">Location</span>
                  <span className="highlight-value">{job.location}</span>
                </div>
              </div>
              <div className="highlight-item">
                <Briefcase className="highlight-icon" />
                <div>
                  <span className="highlight-label">Experience</span>
                  <span className="highlight-value">{job.experience}</span>
                </div>
              </div>
              <div className="highlight-item">
                <IndianRupee className="highlight-icon" />
                <div>
                  <span className="highlight-label">Salary</span>
                  <span className="highlight-value">{job.salary}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="job-description-section card-style">
            <h2>Job Description</h2>
            <div className="description-content">
              <p>{job.description}</p>
              
              <h3>Responsibilities:</h3>
              <ul>
                <li>Develop and maintain web applications using modern technologies.</li>
                <li>Collaborate with cross-functional teams to define, design, and ship new features.</li>
                <li>Write clean, scalable, and well-documented code.</li>
                <li>Participate in code reviews and contribute to technical discussions.</li>
                <li>Ensure performance, quality, and responsiveness of applications.</li>
              </ul>

              <h3>Requirements:</h3>
              <ul>
                <li>Proven experience in relevant technologies.</li>
                <li>Strong understanding of software design patterns and principles.</li>
                <li>Excellent problem-solving and analytical skills.</li>
                <li>Good communication and teamwork abilities.</li>
              </ul>
            </div>
          </div>
        </div>

        <aside className="job-sidebar">
          <div className="apply-card card-style">
            <h3>Ready to Apply?</h3>
            <p>Join {job.company} and make an impact.</p>
            <button 
              className={`apply-btn-large ${hasApplied ? 'applied' : 'btn-primary'}`}
              onClick={handleApply}
              disabled={hasApplied}
            >
              {hasApplied ? (
                <><CheckCircle size={20} /> Applied Successfully</>
              ) : (
                'Apply Now'
              )}
            </button>
          </div>

          <div className="skills-card card-style">
            <h3>Required Skills</h3>
            <div className="skills-tags-large">
              {job.skills.map((skill, index) => (
                <span key={index} className="skill-tag-large">{skill}</span>
              ))}
            </div>
          </div>

          <div className="company-card card-style">
            <h3>About {job.company}</h3>
            <p>A leading technology company providing innovative solutions to clients worldwide.</p>
            <a href="#" className="company-link">Visit Website</a>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default JobDetails;
