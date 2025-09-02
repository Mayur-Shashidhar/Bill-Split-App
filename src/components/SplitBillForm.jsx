import React, { useState } from 'react';
import Button from './Button';

export default function SplitBillForm({ selectedFriend, onSplitBill }) {
  const [bill, setBill] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  const [whoIsPaying, setWhoIsPaying] = useState("user");
  const [note, setNote] = useState("");

  const paidByFriend = bill ? (bill - paidByUser).toFixed(2) : "";

  function handleSubmit(e) {
    e.preventDefault();

    if (!bill || paidByUser === "" || Number(bill) <= 0 || Number(paidByUser) < 0) {
      alert("Please enter valid bill and expense amounts");
      return;
    }

    if (Number(paidByUser) > Number(bill)) {
      alert("Your expense cannot be more than the total bill");
      return;
    }

    const splitAmount = whoIsPaying === "user" ? parseFloat(paidByFriend) : -paidByUser;
    onSplitBill(parseFloat(splitAmount.toFixed(2)), note || `Bill split with ${selectedFriend.name}`);
    
    // Reset form
    setBill("");
    setPaidByUser("");
    setWhoIsPaying("user");
    setNote("");
  }

  return (
    <form className="split-bill-form" onSubmit={handleSubmit}>
      <h3>💰 Split a bill with {selectedFriend.name}</h3>

      <div className="form-group">
        <label>💵 Bill value (₹)</label>
        <input
          type="number"
          value={bill}
          onChange={(e) => setBill(e.target.value === "" ? "" : Number(e.target.value))}
          placeholder="Enter total bill amount in rupees"
          min="0"
          step="0.01"
        />
      </div>

      <div className="form-group">
        <label>🧍‍♀️ Your expense (₹)</label>
        <input
          type="number"
          value={paidByUser}
          onChange={(e) => {
            const value = e.target.value === "" ? "" : Number(e.target.value);
            if (value === "" || value <= Number(bill)) {
              setPaidByUser(value);
            }
          }}
          placeholder="Your portion of the bill in rupees"
          min="0"
          step="0.01"
        />
      </div>

      <div className="form-group">
        <label>👫 {selectedFriend.name}'s expense (₹)</label>
        <input type="number" disabled value={paidByFriend} />
      </div>

      <div className="form-group">
        <label>🤑 Who is paying the bill</label>
        <select
          value={whoIsPaying}
          onChange={(e) => setWhoIsPaying(e.target.value)}
        >
          <option value="user">You</option>
          <option value="friend">{selectedFriend.name}</option>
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

      <div className="form-actions">
        <Button>Split bill</Button>
      </div>
    </form>
  );
}
