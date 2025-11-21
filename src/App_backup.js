// src/App.js - Updated: Removed AddQuestionModal and add functionality
import React, { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

function App() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [questionsData, setQuestionsData] = useState({
    //============================= GD Subjects ================================

    'gd-gk': [
      { q: 'भारतीय सेना की स्थापना कब हुई?', a: '1 अप्रैल 1930', e: 'ब्रिटिश ईस्ट इंडिया कंपनी से जुड़ा।' },
    ],
    'gd-science': [
      { q: 'पानी का रासायनिक सूत्र क्या है?', a: 'H2O', e: 'बेसिक केमिस्ट्री।' },
    ],
    'gd-math': [
      { q: '2 + 2 = ?', a: '4', e: 'बेसिक अरिथमेटिक।' },
    ],
    'gd-reasoning': [
      // रीजनिंग के प्रश्न ऐड करें (हैंडली इन JS फाइल या लोकल में)
    ],

    //============================= Technical Subjects =============================

    'technical-gk': [
      // जीके के प्रश्न ऐड करें
    ],
    'technical-math': [
      { q: 'sin(90°) = ?', a: '1', e: 'ट्रिग्नोमेट्री बेसिक।' },
    ],
    'technical-physics': [
      { q: 'न्यूटन का पहला नियम क्या है?', a: 'जड़त्व का नियम', e: 'मोशन लॉज।' },
    ],
    'technical-chemistry': [
      { q: 'H2SO4 क्या है?', a: 'सल्फ्यूरिक एसिड', e: 'एसिड-बेस।' },
    ],

    //============================= Clerk Subjects =============================

    'clerk-gk': [
      // जीके के प्रश्न ऐड करें
    ],
    'clerk-science': [
      // साइंस के प्रश्न ऐड करें
    ],
    'clerk-math': [
      { q: '5 x 5 = ?', a: '25', e: 'मल्टीप्लिकेशन।' },
    ],
    'clerk-computer': [
      // कंप्यूटर के प्रश्न ऐड करें
    ],
    'clerk-english': [
      // इंग्लिश के प्रश्न ऐड करें
    ],

    //============================= Tradesman Subjects =============================

    'tradesman-gk': [
      { q: 'ट्रेड्समैन में ट्रेड क्या हैं?', a: 'कुक, टेलर आदि', e: '' },
    ],
    'tradesman-reasoning': [
      // रीजनिंग के प्रश्न ऐड करें
    ],
    'tradesman-science': [
      // साइंस के प्रश्न ऐड करें
    ],
    'tradesman-math': [
      { q: '10% ऑफ 100 क्या है?', a: '10', e: 'परसेंटेज कैलकुलेशन।' },
    ],

    //============================= Nursing Subjects =============================
    'nursing-gk': [
      // जीके के प्रश्न ऐड करें
    ],
    'nursing-physics': [
      { q: 'गति का पहला नियम?', a: 'जड़त्व', e: 'फिजिक्स बेसिक।' },
    ],
    'nursing-chemistry': [
      { q: 'अम्ल क्या है?', a: 'H+ आयन देने वाला', e: 'केमिस्ट्री डेफिनिशन।' },
    ],
    'nursing-biology': [
      // बायोलॉजी के प्रश्न ऐड करें
    ],
    'nursing-math': [
      { q: '2 x 3 = ?', a: '6', e: 'बेसिक मैथ।' },
    ]
  });

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('armyQuestions');
    if (saved) {
      setQuestionsData(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage whenever questionsData changes
  useEffect(() => {
    localStorage.setItem('armyQuestions', JSON.stringify(questionsData));
  }, [questionsData]);

  const handlePostSelect = (postId) => {
    setSelectedPost(postId);
    setSelectedSubject(null);
  };

  const handleSubjectSelect = (subjectId) => {
    setSelectedSubject(subjectId);
  };

  // Define posts for Sidebar
const posts = [
  { id: 'gd', name: 'Agniveer General Duty (GD)' },
  { id: 'technical', name: 'Agniveer Technical' },
  { id: 'clerk', name: 'Agniveer Clerk / Store Keeper' },
  { id: 'tradesman', name: 'Agniveer Tradesman' },
  { id: 'nursing', name: 'Agniveer Nursing Assistant' },
];

  return (
    <div className="App">
      <Sidebar posts={posts} onPostSelect={handlePostSelect} selectedPost={selectedPost} />
      <MainContent 
        selectedPost={selectedPost} 
        selectedSubject={selectedSubject}
        onSubjectSelect={handleSubjectSelect}
        questionsData={questionsData}
      />
    </div>
  );
}

export default App;