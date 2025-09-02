import React, { useState, useEffect } from 'react';
import FriendsList from './components/FriendsList';
import AddFriendForm from './components/AddFriendForm';
import SplitBillForm from './components/SplitBillForm';
import GroupBillForm from './components/GroupBillForm';
import TransactionHistory from './components/TransactionHistory';
import FriendsControls from './components/FriendsControls';
import DarkModeToggle from './components/DarkModeToggle';
import Button from './components/Button';

const initialFriends = [];

export default function App() {
  // Clear old localStorage data on first load
  useEffect(() => {
    const oldData = localStorage.getItem('billSplitFriends');
    if (oldData && !localStorage.getItem('billSplitFriends_v2')) {
      localStorage.removeItem('billSplitFriends');
    }
  }, []);

  // Load friends from localStorage or use initial friends
  const [friends, setFriends] = useState(() => {
    try {
      const savedFriends = localStorage.getItem('billSplitFriends_v2');
      return savedFriends ? JSON.parse(savedFriends) : initialFriends;
    } catch (error) {
      console.error('Error loading friends from localStorage:', error);
      return initialFriends;
    }
  });

  // Load transactions from localStorage
  const [transactions, setTransactions] = useState(() => {
    try {
      const savedTransactions = localStorage.getItem('billSplitTransactions');
      return savedTransactions ? JSON.parse(savedTransactions) : [];
    } catch (error) {
      console.error('Error loading transactions from localStorage:', error);
      return [];
    }
  });

  // Load dark mode preference
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      const savedDarkMode = localStorage.getItem('billSplitDarkMode');
      return savedDarkMode ? JSON.parse(savedDarkMode) : false;
    } catch (error) {
      return false;
    }
  });

  const [showAddFriend, setShowAddFriend] = useState(false);
  const [showGroupBill, setShowGroupBill] = useState(false);
  const [showTransactionHistory, setShowTransactionHistory] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");

  // Save friends to localStorage whenever friends state changes
  useEffect(() => {
    try {
      localStorage.setItem('billSplitFriends_v2', JSON.stringify(friends));
    } catch (error) {
      console.error('Error saving friends to localStorage:', error);
    }
  }, [friends]);

  // Save transactions to localStorage whenever transactions change
  useEffect(() => {
    try {
      localStorage.setItem('billSplitTransactions', JSON.stringify(transactions));
    } catch (error) {
      console.error('Error saving transactions to localStorage:', error);
    }
  }, [transactions]);

  // Save dark mode preference
  useEffect(() => {
    try {
      localStorage.setItem('billSplitDarkMode', JSON.stringify(isDarkMode));
      document.body.classList.toggle('dark-mode', isDarkMode);
    } catch (error) {
      console.error('Error saving dark mode preference:', error);
    }
  }, [isDarkMode]);

  function handleShowAddFriend() {
    setShowAddFriend((show) => !show);
    setSelectedFriend(null);
  }

  function handleAddFriend(friend) {
    setFriends((friends) => [...friends, friend]);
    setShowAddFriend(false);
  }

  function handleCancelAddFriend() {
    setShowAddFriend(false);
  }

  function handleSelection(friend) {
    setSelectedFriend((cur) => (cur?.id === friend.id ? null : friend));
    setShowAddFriend(false);
  }

  function handleDeleteFriend(friendId) {
    setFriends((friends) => friends.filter((friend) => friend.id !== friendId));
    // Clear selected friend if the deleted friend was selected
    if (selectedFriend?.id === friendId) {
      setSelectedFriend(null);
    }
  }

  function handleSplitBill(value, note = '') {
    const transaction = {
      id: crypto.randomUUID(),
      friendId: selectedFriend.id,
      amount: value,
      billAmount: Math.abs(value),
      date: new Date().toISOString(),
      note: note
    };

    setTransactions(prev => [...prev, transaction]);
    
    setFriends((friends) =>
      friends.map((friend) =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: parseFloat((friend.balance + value).toFixed(2)), lastActivity: new Date().toISOString() }
          : friend
      )
    );

    setSelectedFriend(null);
  }

  function handleSplitGroupBill(friendUpdates) {
    const groupTransactions = friendUpdates.map(update => ({
      id: crypto.randomUUID(),
      friendId: update.friendId,
      amount: update.amount,
      billAmount: update.billAmount,
      date: new Date().toISOString(),
      note: update.note
    }));

    setTransactions(prev => [...prev, ...groupTransactions]);

    setFriends(friends =>
      friends.map(friend => {
        const update = friendUpdates.find(u => u.friendId === friend.id);
        return update 
          ? { ...friend, balance: parseFloat((friend.balance + update.amount).toFixed(2)), lastActivity: new Date().toISOString() }
          : friend;
      })
    );

    setShowGroupBill(false);
  }

  function handleToggleDarkMode() {
    setIsDarkMode(prev => !prev);
  }

  // Filter and sort friends
  const filteredAndSortedFriends = friends
    .filter(friend => 
      friend.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'balance-high':
          return b.balance - a.balance;
        case 'balance-low':
          return a.balance - b.balance;
        case 'recent':
          return new Date(b.lastActivity || 0) - new Date(a.lastActivity || 0);
        default:
          return 0;
      }
    });

  function handleResetData() {
    if (window.confirm('Are you sure you want to reset all data? This will remove all friends, balances, and transaction history.')) {
      setFriends(initialFriends);
      setTransactions([]);
      setSelectedFriend(null);
      setShowAddFriend(false);
      setShowGroupBill(false);
      setShowTransactionHistory(false);
    }
  }

  return (
    <div className={`app ${isDarkMode ? 'dark-mode' : ''}`}>
      <div className="app-header">
        <h1>
          <span className="emoji">💸</span>
          <span className="title-text">Bill Split App</span>
        </h1>
        <DarkModeToggle isDarkMode={isDarkMode} onToggle={handleToggleDarkMode} />
      </div>
      
      <div className="app-container">
        <div className="main-content">
          <div className="sidebar">
            {friends.length > 0 && (
              <FriendsControls
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                sortBy={sortBy}
                setSortBy={setSortBy}
                friendsCount={filteredAndSortedFriends.length}
              />
            )}

            <FriendsList
              friends={filteredAndSortedFriends}
              selectedFriend={selectedFriend}
              onSelection={handleSelection}
              onDeleteFriend={handleDeleteFriend}
            />

            {showAddFriend && (
              <AddFriendForm 
                onAddFriend={handleAddFriend} 
                onCancel={handleCancelAddFriend}
              />
            )}

            {showGroupBill && (
              <GroupBillForm
                friends={friends}
                onSplitGroupBill={handleSplitGroupBill}
                onCancel={() => setShowGroupBill(false)}
              />
            )}

            <div className="sidebar-actions">
              <Button onClick={handleShowAddFriend} floating={true}>
                {showAddFriend ? "Close" : "Add Friend"}
              </Button>
              
              {friends.length >= 2 && (
                <Button onClick={() => setShowGroupBill(!showGroupBill)}>
                  {showGroupBill ? "Close" : "Group Bill"}
                </Button>
              )}

              {transactions.length > 0 && (
                <Button onClick={() => setShowTransactionHistory(!showTransactionHistory)}>
                  {showTransactionHistory ? "Hide" : "History"}
                </Button>
              )}
              
              <Button onClick={handleResetData} className="btn-delete">
                Reset Data
              </Button>
            </div>
          </div>

          {selectedFriend && (
            <SplitBillForm
              selectedFriend={selectedFriend}
              onSplitBill={handleSplitBill}
              key={selectedFriend.id}
            />
          )}
        </div>

        {showTransactionHistory && (
          <div className="transaction-history-container">
            <TransactionHistory
              transactions={transactions}
              friends={friends}
            />
          </div>
        )}
      </div>
    </div>
  );
}
