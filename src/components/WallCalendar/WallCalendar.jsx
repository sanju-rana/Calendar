import React, { useState, useEffect } from 'react';
import HeroImage from '../HeroImage/HeroImage';
import CalendarGrid from '../CalendarGrid/CalendarGrid';
import NotesPanel from '../NotesPanel/NotesPanel';
import './WallCalendar.css';

const WallCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [direction, setDirection] = useState(0);
  
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('calendar_notes');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('calendar_notes', JSON.stringify(notes));
  }, [notes]);

  const handlePrevMonth = () => {
    setDirection(-1);
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setDirection(1);
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleDateSelect = (date) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(date);
      setEndDate(null);
    } else if (startDate && !endDate) {
      if (date < startDate) {
        setStartDate(date);
      } else if (date.getTime() === startDate.getTime()) {
        setEndDate(date);
      } else {
        setEndDate(date);
      }
    }
  };

  return (
    <div className="wall-calendar full-paper-layout">
      {/* Physical Spiral Binding */}
      <div className="calendar-binding">
        {Array.from({ length: 32 }).map((_, i) => (
          <div key={i} className="binding-hole">
             <div className="binding-ring"></div>
          </div>
        ))}
      </div>
      
      <HeroImage currentDate={currentDate} />
      
      <div className="calendar-bottom-half">
        <NotesPanel 
          startDate={startDate} 
          endDate={endDate} 
          currentDate={currentDate}
          notes={notes}
          setNotes={setNotes}
        />
        <CalendarGrid 
          currentDate={currentDate}
          startDate={startDate}
          endDate={endDate}
          notes={notes} 
          onDateSelect={handleDateSelect}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
          direction={direction}
        />
      </div>
    </div>
  );
};

export default WallCalendar;
