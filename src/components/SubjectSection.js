// src/components/SubjectSection.js - Minor: Added icons using Unicode
import React from 'react';

const SubjectSection = ({ title, subjects, onSelect, selectedSubject }) => {
  const subjectIcons = {
    gk: '🌍',
    science: '🔬',
    math: '📐',
    reasoning: '🧠',
    physics: '⚛️',
    chemistry: '🧪',
    biology: '🧬',
    computer: '💻',
    english: '📖',
  };

  const getIcon = (name) => {
    if (name.toLowerCase().includes('gk')) return subjectIcons.gk;
    if (name.toLowerCase().includes('science') || name.toLowerCase().includes('gs')) return subjectIcons.science;
    if (name.toLowerCase().includes('math')) return subjectIcons.math;
    if (name.toLowerCase().includes('reasoning')) return subjectIcons.reasoning;
    if (name.toLowerCase().includes('physics')) return subjectIcons.physics;
    if (name.toLowerCase().includes('chemistry')) return subjectIcons.chemistry;
    if (name.toLowerCase().includes('biology')) return subjectIcons.biology;
    if (name.toLowerCase().includes('computer')) return subjectIcons.computer;
    if (name.toLowerCase().includes('english')) return subjectIcons.english;
    return '📚';
  };

  return (
    <div className="subject-section">
      <h2 className="section-title">{title}</h2>
      <div className="subjects-grid">
        {subjects.map((sub) => (
          <button 
            key={sub.id}
            className={`subject-btn ${selectedSubject === sub.id ? 'active' : ''}`}
            onClick={() => onSelect(sub.id)}
          >
            <span className="subject-icon">{getIcon(sub.name)}</span>
            {sub.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SubjectSection;