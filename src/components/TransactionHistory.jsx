import React from 'react';

export default function TransactionHistory({ transactions, friends }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="transaction-history">
        <h3>📈 Transaction History</h3>
        <div className="empty-transactions">
          <p>No transactions yet. Start splitting bills to see your history!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="transaction-history">
      <h3>📈 Transaction History</h3>
      <div className="transactions-list">
        {transactions.slice(-10).reverse().map((transaction) => {
          const friend = friends.find(f => f.id === transaction.friendId);
          const date = new Date(transaction.date).toLocaleDateString();
          const time = new Date(transaction.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          
          return (
            <div key={transaction.id} className="transaction-item">
              <div className="transaction-info">
                <div className="transaction-header">
                  <span className="friend-name">{friend?.name || 'Unknown'}</span>
                  <span className="transaction-date">{date} at {time}</span>
                </div>
                <div className="transaction-details">
                  <span className="bill-amount">Bill: ₹{transaction.billAmount.toFixed(2)}</span>
                  <span className={`balance-change ${transaction.amount >= 0 ? 'positive' : 'negative'}`}>
                    {transaction.amount >= 0 ? '+' : ''}₹{Math.abs(transaction.amount).toFixed(2)}
                  </span>
                </div>
                {transaction.note && (
                  <div className="transaction-note">"{transaction.note}"</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
