import React from 'react';

export default function FriendsControls({ 
  searchTerm, 
  setSearchTerm, 
  sortBy, 
  setSortBy,
  friendsCount 
}) {
  return (
    <div className="friends-controls">
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Search friends..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      
      <div className="sort-container">
        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="name">Sort by Name</option>
          <option value="balance-high">Highest Balance</option>
          <option value="balance-low">Lowest Balance</option>
          <option value="recent">Most Recent</option>
        </select>
      </div>
      
      <div className="friends-count">
        {friendsCount} friend{friendsCount !== 1 ? 's' : ''}
      </div>
    </div>
  );
}
