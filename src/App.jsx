import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';
import SavedJobs from './pages/SavedJobs';
import { ArrowUp } from 'lucide-react';
import './styles/App.css';

function App() {
  const [savedJobs, setSavedJobs] = useState([]);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();

  // Load saved jobs from local storage on initial render
  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem('savedJobs')) || [];
    setSavedJobs(storedJobs);
  }, []);

  // Save to local storage whenever savedJobs changes
  useEffect(() => {
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
  }, [savedJobs]);

  // Scroll to top button logic
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const toggleSaveJob = (job) => {
    const isSaved = savedJobs.some(saved => saved.id === job.id);
    if (isSaved) {
      setSavedJobs(savedJobs.filter(saved => saved.id !== job.id));
    } else {
      setSavedJobs([...savedJobs, job]);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Navbar savedCount={savedJobs.length} />
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs savedJobs={savedJobs} toggleSaveJob={toggleSaveJob} />} />
          <Route path="/jobs/:id" element={<JobDetails savedJobs={savedJobs} toggleSaveJob={toggleSaveJob} />} />
          <Route path="/saved" element={<SavedJobs savedJobs={savedJobs} toggleSaveJob={toggleSaveJob} />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>&copy; {new Date().getFullYear()} Smart Job Portal. All rights reserved.</p>
        </div>
      </footer>

      {showScrollTop && (
        <button className="scroll-top-btn" onClick={scrollToTop} aria-label="Scroll to top">
          <ArrowUp size={24} />
        </button>
      )}
    </div>
  );
}

export default App;
