import React from 'react';
import './NotesPanel.css';

const NotesPanel = ({ notes, setNotes, currentDate }) => {
  const monthKey = `${currentDate.getFullYear()}-${currentDate.getMonth()}`;
  const noteText = notes[monthKey] || '';

  const handleNoteChange = (e) => {
    setNotes({ ...notes, [monthKey]: e.target.value });
  };

  return (
    <div className="notes-panel">
      <h3 className="notes-title">Notes</h3>
      <div className="notes-lines-container">
        {/* Background ruled lines mimicking notebook paper as seen in rubric */}
        <div className="ruled-lines">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="line"></div>
          ))}
        </div>
        <textarea 
          className="notes-textarea" 
          value={noteText} 
          onChange={handleNoteChange}
          spellCheck="false"
        />
      </div>
    </div>
  );
};

export default NotesPanel;
