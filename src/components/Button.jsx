import React from 'react';

export default function Button({ children, onClick, className = "", floating = false }) {
  return (
    <button className={`btn ${className} ${floating ? 'btn-floating' : ''}`} onClick={onClick}>
      {children}
      {floating && (
        <>
          <span className="sparkle sparkle-1">✨</span>
          <span className="sparkle sparkle-2">⭐</span>
          <span className="sparkle sparkle-3">💫</span>
        </>
      )}
    </button>
  );
}
