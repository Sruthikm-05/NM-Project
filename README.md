# Smart Job Portal

## 1. Project Overview
Smart Job Portal is a modern, responsive web application built with React that allows users to browse, search, filter, and bookmark job listings. The application is designed with a professional UI, featuring a dynamic layout, hover effects, and a seamless user experience. 

## 2. Features
- **Home Page**: Includes a professional hero section, search functionality, featured jobs, and vital statistics.
- **Job Listing Page**: Displays all jobs in a responsive card layout with comprehensive filtering and searching capabilities.
- **Search Functionality**: Instant search by job title, company name, or skills.
- **Advanced Filters**: Filter jobs by Role, Location, and Experience.
- **Job Details Page**: Comprehensive view of job descriptions, responsibilities, requirements, and company details.
- **Bookmark Jobs**: Users can save and remove jobs, with data persisting in LocalStorage even after a refresh.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop views.
- **Bonus Features**: Job count, loading spinners, back navigation, scroll-to-top button, and informative "no jobs found" states.

## 3. Technologies Used
- **Frontend**: React (Functional Components, Hooks), React Router DOM, Vite
- **Styling**: Vanilla CSS with modern CSS Variables and Flexbox/Grid
- **Icons**: Lucide React
- **Storage**: LocalStorage (for saving bookmarked jobs)
- **Data**: Dummy JSON Data

## 4. Folder Structure
```text
src/
├── components/
│   ├── FilterPanel.jsx
│   ├── JobCard.jsx
│   ├── Navbar.jsx
│   └── SearchBar.jsx
├── data/
│   └── jobs.js
├── pages/
│   ├── Home.jsx
│   ├── JobDetails.jsx
│   ├── Jobs.jsx
│   └── SavedJobs.jsx
├── styles/
│   ├── App.css
│   ├── Filter.css
│   ├── Home.css
│   ├── JobCard.css
│   ├── JobDetails.css
│   ├── Jobs.css
│   ├── Navbar.css
│   └── SavedJobs.css
├── App.jsx
├── index.css
└── main.jsx
```

## 5. Installation Steps
1. Clone the repository or download the source code.
2. Navigate into the project directory:
   ```bash
   cd react-project
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm start
   ```
5. Open your browser and visit `http://localhost:5173` (or the port specified by Vite).

## 6. Future Enhancements
- **Backend Integration**: Connect to a real REST API or GraphQL endpoint (e.g., Node.js/Express with MongoDB) to fetch real job data.
- **User Authentication**: Implement user signup/login using JWT or Firebase Authentication to manage profiles.
- **Resume Upload**: Allow users to upload their resumes when applying for a job.
- **Employer Dashboard**: Create a separate portal for employers to post and manage job listings.
- **Pagination/Infinite Scroll**: Implement pagination or infinite scrolling for handling large volumes of job data.
