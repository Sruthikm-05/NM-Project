import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { jobs } from '../data/jobs';
import JobCard from '../components/JobCard';
import '../styles/Home.css';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/jobs?search=${encodeURIComponent(searchTerm)}`);
    } else {
      navigate('/jobs');
    }
  };

  // Get top 3 latest jobs for featured section
  const featuredJobs = [...jobs].slice(0, 3);

  return (
    <div className="home fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
        
        <div className="hero-content">
          <h1 className="hero-title">
            Find Your <span className="highlight-text">Dream Job</span> Today
          </h1>
          <p className="hero-subtitle">
            Discover thousands of job opportunities with all the information you need.
            It's your future. Come find it.
          </p>
          
          <form className="hero-search" onSubmit={handleSearch}>
            <div className="search-input-wrapper">
              <Search className="search-icon" size={24} />
              <input 
                type="text" 
                placeholder="Job title, keywords, or company..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="hero-search-input"
              />
            </div>
            <button type="submit" className="btn-primary search-btn">Search Jobs</button>
          </form>
          
          <div className="popular-searches">
            <span>Popular:</span>
            <button type="button" onClick={() => navigate('/jobs?search=React')} className="tag-btn">React</button>
            <button type="button" onClick={() => navigate('/jobs?search=Python')} className="tag-btn">Python</button>
            <button type="button" onClick={() => navigate('/jobs?search=Java')} className="tag-btn">Java</button>
            <button type="button" onClick={() => navigate('/jobs?search=AWS')} className="tag-btn">AWS</button>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="featured-section container">
        <div className="section-header">
          <h2 className="section-title">Featured Jobs</h2>
          <button onClick={() => navigate('/jobs')} className="view-all-btn btn-outline">
            View All Jobs
          </button>
        </div>
        
        <div className="featured-grid">
          {featuredJobs.map((job, index) => (
            <div key={job.id} style={{ animationDelay: `${index * 0.1}s` }} className="stagger-fade-in">
              <JobCard 
                job={job} 
                isFeatured={true}
              />
            </div>
          ))}
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="stats-section">
        <div className="container stats-container">
          <div className="stat-card">
            <h3 className="stat-number">20+</h3>
            <p className="stat-text">Active Jobs</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">10+</h3>
            <p className="stat-text">Top Companies</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">100%</h3>
            <p className="stat-text">Free for Candidates</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
