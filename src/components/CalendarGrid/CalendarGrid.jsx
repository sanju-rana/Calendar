import React from 'react';
import './CalendarGrid.css';

const daysOfWeek = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

const CalendarGrid = ({ currentDate, startDate, endDate, onDateSelect, onPrevMonth, onNextMonth }) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
  const getFirstDayOfMonth = (y, m) => {
      let day = new Date(y, m, 1).getDay();
      return day === 0 ? 6 : day - 1; 
  };
  
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  
  const days = Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1));
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i);
  
  const isBetween = (d, start, end) => {
    if (!start || !end) return false;
    const dateQuery = new Date(d).setHours(0,0,0,0);
    const dateStart = new Date(start).setHours(0,0,0,0);
    const dateEnd = new Date(end).setHours(0,0,0,0);
    return dateQuery > dateStart && dateQuery < dateEnd;
  };
  
  const isSameDay = (d1, d2) => {
    return d1 && d2 && 
      d1.getDate() === d2.getDate() && 
      d1.getMonth() === d2.getMonth() && 
      d1.getFullYear() === d2.getFullYear();
  };

  return (
    <div className="calendar-grid-container">
      <div className="calendar-controls">
        <button className="nav-button" onClick={onPrevMonth}>&lt;</button>
        <div style={{flex: 1}}></div>
        <button className="nav-button" onClick={onNextMonth}>&gt;</button>
      </div>
      <div className="calendar-grid-header">
        {daysOfWeek.map((day, idx) => (
          <div key={day} className={`weekday-label ${idx >= 5 ? 'weekend' : ''}`}>{day}</div>
        ))}
      </div>
      <div className="calendar-grid">
        {emptyDays.map(empty => (
          <div key={`empty-${empty}`} className="day-cell empty"></div>
        ))}
        {days.map(date => {
          const isToday = isSameDay(date, new Date());
          const isStart = isSameDay(date, startDate);
          const isEnd = isSameDay(date, endDate);
          const inRange = isBetween(date, startDate, endDate);
          const isWeekend = date.getDay() === 0 || date.getDay() === 6; // Sunday=0, Saturday=6
          
          let classes = "day-cell";
          if (isStart || isEnd) classes += " selected";
          else if (inRange) classes += " in-range";
          else if (isToday) classes += " today";
          else if (isWeekend) classes += " weekend-day";
          
          return (
            <button key={date.getDate()} className={classes} onClick={() => onDateSelect(date)}>
              {date.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
