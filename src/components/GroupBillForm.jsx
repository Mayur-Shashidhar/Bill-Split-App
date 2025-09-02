import React, { useState } from 'react';
import Button from './Button';

export default function GroupBillForm({ friends, onSplitGroupBill, onCancel }) {
  const [bill, setBill] = useState("");
  const [selectedFriends, setSelectedFriends] = useState([]);
  const [splitType, setSplitType] = useState("equal");
  const [whoIsPaying, setWhoIsPaying] = useState("user");
  const [note, setNote] = useState("");

  function handleFriendToggle(friendId) {
    setSelectedFriends(prev => 
      prev.includes(friendId) 
        ? prev.filter(id => id !== friendId)
        : [...prev, friendId]
    );
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!bill || selectedFriends.length === 0) {
      alert("Please enter a bill amount and select at least one friend");
      return;
    }

    const billAmount = Number(bill);
    const totalPeople = selectedFriends.length + 1; // +1 for user
    const amountPerPerson = parseFloat((billAmount / totalPeople).toFixed(2));

    // Calculate how much each friend owes/is owed
    const friendUpdates = selectedFriends.map(friendId => {
      let amount;
      if (whoIsPaying === "user") {
        // User paid, friends owe user
        amount = amountPerPerson;
      } else if (whoIsPaying === friendId) {
        // This friend paid, they get money from everyone else
        amount = parseFloat((-(billAmount - amountPerPerson)).toFixed(2));
      } else {
        // Another friend paid, this friend owes them
        amount = -amountPerPerson;
      }

      return {
        friendId,
        amount: parseFloat(amount.toFixed(2)),
        billAmount,
        note: note || `Group bill with ${selectedFriends.length + 1} people`
      };
    });

    onSplitGroupBill(friendUpdates);
  }

  return (
    <form className="group-bill-form" onSubmit={handleSubmit}>
      <h3>👥 Split Group Bill</h3>

      <div className="form-group">
        <label>💵 Total Bill Amount (₹)</label>
        <input
          type="number"
          value={bill}
          onChange={(e) => setBill(e.target.value)}
          placeholder="Enter total bill amount"
          min="0"
          step="0.01"
        />
      </div>

      <div className="form-group">
        <label>👫 Select Friends to Split With</label>
        <div className="friends-selection">
          {friends.map(friend => (
            <label key={friend.id} className="friend-checkbox">
              <div className="friend-info-group">
                <img src={friend.image} alt={friend.name} className="checkbox-avatar" />
                <span className="friend-name">{friend.name}</span>
              </div>
              <input
                type="checkbox"
                checked={selectedFriends.includes(friend.id)}
                onChange={() => handleFriendToggle(friend.id)}
              />
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>🤑 Who is paying the bill?</label>
        <select value={whoIsPaying} onChange={(e) => setWhoIsPaying(e.target.value)}>
          <option value="user">You</option>
          {selectedFriends.map(friendId => {
            const friend = friends.find(f => f.id === friendId);
            return (
              <option key={friendId} value={friendId}>{friend?.name}</option>
            );
          })}
        </select>
      </div>

      <div className="form-group">
        <label>📝 Note (Optional)</label>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add a note about this bill"
        />
      </div>

      {selectedFriends.length > 0 && bill && (
        <div className="split-preview">
          <h4>Split Preview:</h4>
          <p>₹{(Number(bill) / (selectedFriends.length + 1)).toFixed(2)} per person</p>
          <p>Total people: {selectedFriends.length + 1}</p>
        </div>
      )}

      <div className="form-actions">
        <Button type="submit">Split Bill</Button>
        <Button type="button" onClick={onCancel} className="btn-delete">
          Cancel
        </Button>
      </div>
    </form>
  );
}
