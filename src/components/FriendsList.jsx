import React from 'react';
import Friend from './Friend';

export default function FriendsList({ friends, onSelection, selectedFriend, onDeleteFriend }) {
  if (friends.length === 0) {
    return (
      <div className="empty-friends-state">
        <div className="empty-state-content">
          <h3>👥 No Friends Yet</h3>
          <p>Start by adding your first friend to begin splitting bills!</p>
          <p>Click the "Add Friend" button below to get started.</p>
        </div>
      </div>
    );
  }

  return (
    <ul className="friends-list">
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          onSelection={onSelection}
          selectedFriend={selectedFriend}
          onDeleteFriend={onDeleteFriend}
        />
      ))}
    </ul>
  );
}
