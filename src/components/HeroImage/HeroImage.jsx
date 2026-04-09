import React from 'react';
import './HeroImage.css';

const monthNames = [
  "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
  "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
];

const HeroImage = ({ currentDate }) => {
  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();
  
  // Hardcoded to an exceptionally beautiful, cohesive blue mountain landscape from Unsplash 
  // This guarantees the calendar always looks incredibly sleek and color-coordinated. 
  const imageUrl = `https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=800&auto=format&fit=crop`;

  return (
    <div className="hero-container">
      <img src={imageUrl} className="hero-photo" alt="Landscape" />
      
      <svg className="hero-shape-overlay" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* The sharp polygon dynamically matches your watercolor palette */}
        <polygon points="0,100 0,72 35,90 100,50 100,100" fill="var(--c-accent)" />
        {/* White polygon on bottom left corner overlapping blue */}
        <polygon points="0,100 0,85 30,100" fill="#ffffff" />
      </svg>
      
      <div className="hero-date-text">
        <div className="hero-year">{year}</div>
        <div className="hero-month">{monthNames[month]}</div>
      </div>
    </div>
  );
};

export default HeroImage;
