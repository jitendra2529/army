// src/components/Sidebar.js - Minor: Added icons using Unicode for attractiveness
import React from 'react';

const Sidebar = ({ posts, onPostSelect, selectedPost }) => {
  const postIcons = {
    gd: '⚔️',
    technical: '🔧',
    clerk: '📋',
    tradesman: '🛠️',
    nursing: '🩺',
  };

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">
        <span role="img" aria-label="army">🇮🇳</span> ARMY Posts (Agniveer)
      </h2>
      {posts.map((post) => (
        <button 
          key={post.id}
          className={`post-btn ${selectedPost === post.id ? 'active' : ''}`}
          onClick={() => onPostSelect(post.id)}
        >
          <span className="post-icon">{postIcons[post.id] || '📝'}</span>
          {post.name}
        </button>
      ))}
    </div>
  );
};

export default Sidebar;