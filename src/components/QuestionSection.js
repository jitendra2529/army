// src/components/QuestionSection.js - Updated: Changed hover to click toggle for mobile compatibility; Added better structure for attractiveness
import React, { useState } from 'react';

const QuestionSection = ({ title, questions }) => {
  const [expandedQuestions, setExpandedQuestions] = useState({});

  const toggleQuestion = (index) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="question-section">
      <h2 className="section-title">{title}</h2>
      {questions.length === 0 ? (
        // <p className="no-questions">कोई प्रश्न नहीं मिला। नए प्रश्न ऐड करने के लिए App.js में questionsData ऐरे में ऐड करें।</p>
        <p className="no-questions">Working This Project</p>
      ) : (
        questions.map((item, index) => (
          <div key={index} className="question">
            <button 
              className="question-header"
              onClick={() => toggleQuestion(index)}
            >
              <span className="question-number">{index + 1}.</span>
              <h3 className="question-text">{item.q}</h3>
              <span className="toggle-icon">{expandedQuestions[index] ? '−' : '+'}</span>
            </button>
            {expandedQuestions[index] && (
              <div className="question-content">
                <div className="answer">Answer: <strong>{item.a}</strong></div>
                {item.e && <div className="example">Example: {item.e}</div>}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default QuestionSection;