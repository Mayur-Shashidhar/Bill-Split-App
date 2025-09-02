import React from 'react';
import Button from './Button';

export default function Friend({ friend, onSelection, selectedFriend, onDeleteFriend }) {
  const isSelected = selectedFriend?.id === friend.id;

  function handleDelete() {
    if (window.confirm(`Are you sure you want to delete ${friend.name}?`)) {
      onDeleteFriend(friend.id);
    }
  }

  return (
    <li className={`friend ${isSelected ? 'friend-selected' : ''}`}>
      <div className="friend-info">
        <img 
          className="friend-avatar" 
          src={friend.image} 
          alt={friend.name} 
        />
        <div className="friend-details">
          <h3>{friend.name}</h3>
          
          {friend.balance < 0 && (
            <p className="red">
              You owe {friend.name} ₹{Math.abs(friend.balance).toFixed(2)}
            </p>
          )}
          
          {friend.balance > 0 && (
            <p className="green">
              {friend.name} owes you ₹{friend.balance.toFixed(2)}
            </p>
          )}
          
          {friend.balance === 0 && (
            <p className="even">
              You and {friend.name} are even
            </p>
          )}
        </div>
      </div>

      <div className="friend-actions">
        <Button onClick={() => onSelection(friend)}>
          {isSelected ? "Close" : "Select"}
        </Button>
        <Button onClick={handleDelete} className="btn-delete">
          Delete
        </Button>
      </div>
    </li>
  );
}
