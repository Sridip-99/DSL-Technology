import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Projects.css';

const PROJECTS_DATA = [
  { id: 1, title: "Commercial CCTV Setup", category: "Installation", image: "/service1.png" },
  { id: 2, title: "Industrial Security System", category: "Installation", image: "/service1.png" },
  { id: 3, title: "Smart Home Integration", category: "Automation", image: "/service1.png" },
  { id: 4, title: "Laptop Repair - Dell XPS", category: "Repair", image: "/service1.png" },
  { id: 5, title: "Biometric Access Control", category: "Security", image: "/service1.png" },
  { id: 6, title: "Network Infrastructure", category: "IT Services", image: "/service1.png" },
  { id: 7, title: "Office Surveillance", category: "Installation", image: "/service1.png" },
  { id: 8, title: "Motherboard Repair", category: "Repair", image: "/service1.png" },
  { id: 9, title: "Server Maintenance", category: "IT Services", image: "/service1.png" },
  { id: 10, title: "Residential CCTV", category: "Installation", image: "/service1.png" },
  { id: 11, title: "Sound System Repairing", category: "Repair", image: "/service1.png" },
  { id: 12, title: "Data Recovery", category: "Repair", image: "/service1.png" },
];

const ITEMS_PER_PAGE = 6;

const Projects = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(PROJECTS_DATA.map(p => p.category))];

  const filteredProjects = filter === "All" 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === filter);

  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProjects = filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <div className="projects-page">
      <div className="page-header">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Our Projects
          </motion.h1>
          <p>A glimpse of our successful installations and repairs.</p>
        </div>
      </div>

      <div className="container">
        {/* <div className="filter-bar">
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => { setFilter(cat); setCurrentPage(1); }}
            >
              {cat}
            </button>
          ))}
        </div> */}

        <motion.div 
          layout
          className="projects-grid"
        >
          <AnimatePresence mode='popLayout'>
            {currentProjects.map(project => (
              <motion.div 
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="project-card"
              >
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <span className="category">{project.category}</span>
                  </div>
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {totalPages > 1 && (
          <div className="pagination">
            <button 
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              Prev
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button 
                key={i + 1}
                className={currentPage === i + 1 ? 'active' : ''}
                onClick={() => handlePageChange(i + 1)}
              >
                {i + 1}
              </button>
            ))}
            <button 
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
