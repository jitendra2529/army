// src/components/MainContent.js - No changes
import React, { useState, useEffect } from 'react';
import SubjectSection from './SubjectSection';
import QuestionSection from './QuestionSection';

const postSubjects = {
  gd: [
    { id: 'gd-gk', name: 'GK' },
    { id: 'gd-science', name: 'Science (GS)' },
    { id: 'gd-math', name: 'Maths' },
    { id: 'gd-reasoning', name: 'Reasoning' },
  ],
  technical: [
    { id: 'technical-gk', name: 'GK' },
    { id: 'technical-math', name: 'Maths' },
    { id: 'technical-physics', name: 'Physics' },
    { id: 'technical-chemistry', name: 'Chemistry' },
  ],
  clerk: [
    { id: 'clerk-gk', name: 'GK' },
    { id: 'clerk-science', name: 'Science (GS)' },
    { id: 'clerk-math', name: 'Maths' },
    { id: 'clerk-computer', name: 'Computer' },
    { id: 'clerk-english', name: 'English' },
  ],
  tradesman: [
    { id: 'tradesman-gk', name: 'GK' },
    { id: 'tradesman-reasoning', name: 'Reasoning' },
    { id: 'tradesman-science', name: 'Science (GS)' },
    { id: 'tradesman-math', name: 'Maths' },
  ],
  nursing: [
    { id: 'nursing-gk', name: 'GK' },
    { id: 'nursing-physics', name: 'Physics' },
    { id: 'nursing-chemistry', name: 'Chemistry' },
    { id: 'nursing-biology', name: 'Biology' },
    { id: 'nursing-math', name: 'Maths' },
  ],
};

const getPostTitle = (postId) => {
  const titles = {
    gd: 'Agniveer General Duty (GD) - Select Subject',
    technical: 'Agniveer Technical - Select Subject',
    clerk: 'Agniveer Clerk / Store Keeper - Select Subject',
    tradesman: 'Agniveer Tradesman - Select Subject',
    nursing: 'Agniveer Nursing Assistant - Select Subject',
  };
  return titles[postId] || '';
};

const getSubjectName = (subjectId) => {
  const map = {
    'gd-gk': 'GD - GK', 'gd-science': 'GD - Science (GS)', 'gd-math': 'GD - Maths', 'gd-reasoning': 'GD - Reasoning',
    'technical-gk': 'Technical - GK', 'technical-math': 'Technical - Maths', 'technical-physics': 'Technical - Physics', 'technical-chemistry': 'Technical - Chemistry',
    'clerk-gk': 'Clerk - GK', 'clerk-science': 'Clerk - Science (GS)', 'clerk-math': 'Clerk - Maths', 'clerk-computer': 'Clerk - Computer', 'clerk-english': 'Clerk - English',
    'tradesman-gk': 'Tradesman - GK', 'tradesman-reasoning': 'Tradesman - Reasoning', 'tradesman-science': 'Tradesman - Science (GS)', 'tradesman-math': 'Tradesman - Maths',
    'nursing-gk': 'Nursing - GK', 'nursing-physics': 'Nursing - Physics', 'nursing-chemistry': 'Nursing - Chemistry', 'nursing-biology': 'Nursing - Biology', 'nursing-math': 'Nursing - Maths',
  };
  return map[subjectId] || subjectId.replace(/-/g, ' ').toUpperCase();
};

const MainContent = ({ selectedPost, selectedSubject, onSubjectSelect, questionsData }) => {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    if (selectedSubject) {
      setQuestions(questionsData[selectedSubject] || []);
    }
  }, [selectedSubject, questionsData]);

  if (!selectedPost) {
    return <div className="no-selection">कृपया कोई पोस्ट चुनें...</div>;
  }

  const subjects = postSubjects[selectedPost] || [];

  return (
    <div className="main-content">
      <SubjectSection 
        title={getPostTitle(selectedPost)} 
        subjects={subjects} 
        onSelect={onSubjectSelect}
        selectedSubject={selectedSubject}
      />
      {selectedSubject && (
        <QuestionSection 
          subjectId={selectedSubject} 
          questions={questions} 
          title={getSubjectName(selectedSubject)}
        />
      )}
    </div>
  );
};

export default MainContent;