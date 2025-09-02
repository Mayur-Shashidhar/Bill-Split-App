import React from 'react';

export default function DarkModeToggle({ isDarkMode, onToggle }) {
  return (
    <button 
      className="dark-mode-toggle" 
      onClick={onToggle}
      aria-label="Toggle dark mode"
    >
      <span className="toggle-icon">
        {isDarkMode ? '☀️' : '🌙'}
      </span>
      <span className="toggle-text">
        {isDarkMode ? 'Light' : 'Dark'}
      </span>
    </button>
  );
}
