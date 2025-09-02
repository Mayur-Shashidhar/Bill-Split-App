# 💸 Bill Split App

A futuristic, friendship-themed React application for splitting bills and managing expenses among friends. Built with modern web technologies and featuring stunning animations and glass-morphism design.

## ✨ Features

### 🚀 Core Functionality
- **Friend Management**: Add, delete, and manage friends with profile pictures
- **Individual Bill Splitting**: Split bills between you and a specific friend
- **Group Bill Splitting**: Split bills among multiple friends simultaneously
- **Balance Tracking**: Real-time balance calculations with visual indicators
- **Transaction History**: Complete history of all bill splits with timestamps
- **Data Persistence**: All data saved locally using localStorage

### 🎨 Modern UI/UX
- **Futuristic Design**: Glass-morphism effects with backdrop blur
- **Dark/Light Mode**: Toggle between themes with smooth transitions
- **Responsive Layout**: Full-screen adaptive design for all devices
- **Interactive Animations**: Pulsing buttons, floating effects, and sparkle particles
- **Friendship Theme**: Warm gradients and colors representing connection and trust

### 🔍 Advanced Features
- **Search & Filter**: Find friends quickly with real-time search
- **Smart Sorting**: Sort by name, balance, or recent activity
- **Image Upload**: Custom profile pictures with preview
- **Precise Calculations**: All monetary values rounded to 2 decimal places
- **INR Currency**: Localized for Indian Rupees with proper formatting

## 🛠️ Technologies Used

- **React 18.2.0**: Modern functional components with hooks
- **Vite 4.4.5**: Fast development server and build tool
- **CSS3**: Advanced animations, gradients, and glass-morphism
- **LocalStorage API**: Client-side data persistence
- **FileReader API**: Image upload and processing
- **Modern JavaScript**: ES6+ features and crypto.randomUUID()

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Bill Split"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🎮 How to Use

### Adding Friends
1. Click the **pulsing "Add Friend" button**
2. Enter friend's name and upload a profile picture
3. Click "Add" to save the friend

### Splitting Bills (Individual)
1. Select a friend from your list
2. Enter the bill amount and optional note
3. Choose who paid the bill
4. Click "Split Bill" to calculate balances

### Splitting Bills (Group)
1. Click "Group Bill" button
2. Select multiple friends using checkboxes
3. Enter total bill amount and note
4. Choose who paid the bill
5. View the split preview and confirm

### Managing Data
- **Search**: Use the search bar to find specific friends
- **Sort**: Choose sorting options (name, balance, recent activity)
- **History**: Click "History" to view all past transactions
- **Reset**: Use "Reset Data" to clear all information
- **Dark Mode**: Toggle the theme using the button in the header

## 🎨 Design Features

### Animations & Effects
- **Pulsing Buttons**: Add Friend button pulses with scaling and glow effects
- **Sparkle Particles**: Animated ✨⭐💫 particles orbit around buttons on hover
- **Glass Morphism**: Translucent cards with backdrop blur effects
- **Gradient Text**: Animated rainbow gradients on the main title
- **Hover Effects**: Cards lift and glow when hovered
- **Smooth Transitions**: Cubic-bezier animations throughout

### Color Scheme
- **Primary Gradients**: Purple to pink cosmic backgrounds
- **Friendship Colors**: Warm, inviting color palette
- **Status Indicators**: Green (owes you), Pink (you owe), Light green (even)
- **Neon Accents**: Glowing text effects for balance amounts

### Layout
- **Full-Screen Design**: Maximum use of available space
- **Centered Content**: Transaction history and forms centered below friends
- **Responsive Grid**: Adaptive layout for different screen sizes
- **Professional Typography**: Modern system fonts with proper hierarchy

## 📁 Project Structure

```
Bill Split/
├── src/
│   ├── components/
│   │   ├── AddFriendForm.jsx      # Form for adding new friends
│   │   ├── Button.jsx             # Reusable button with animations
│   │   ├── DarkModeToggle.jsx     # Theme switcher component
│   │   ├── Friend.jsx             # Individual friend display
│   │   ├── FriendsControls.jsx    # Search and sort controls
│   │   ├── FriendsList.jsx        # Container for all friends
│   │   ├── GroupBillForm.jsx      # Multi-friend bill splitting
│   │   ├── SplitBillForm.jsx      # Individual bill splitting
│   │   └── TransactionHistory.jsx # Transaction display
│   ├── App.jsx                    # Main application component
│   ├── index.css                  # All styling and animations
│   └── main.jsx                   # React entry point
├── package.json                   # Project dependencies
└── README.md                      # This file
```

## 🎯 Key Components

### App.jsx
- Central state management for friends, transactions, and UI state
- Handles all business logic for bill splitting calculations
- Manages localStorage persistence and dark mode

### Button.jsx
- Reusable button component with animation support
- Special `floating` prop for enhanced effects
- Sparkle particle system for visual appeal

### GroupBillForm.jsx
- Advanced multi-friend selection with checkboxes
- Real-time split preview calculations
- Support for different payment scenarios

### TransactionHistory.jsx
- Complete transaction log with timestamps
- Color-coded balance changes
- Responsive card layout

## 💡 Features in Detail

### Smart Balance Calculations
- Automatically updates friend balances when bills are split
- Handles complex scenarios (who paid, who owes whom)
- Precise decimal handling with 2-place rounding
- Real-time balance updates across the application

### Data Persistence
- All friends and transactions saved to localStorage
- Dark mode preference remembered
- Automatic data restoration on app reload
- Clean slate experience for new users

### Responsive Design
- Full-width layout on larger screens
- Adaptive card sizing for mobile devices
- Touch-friendly button sizing
- Optimized typography for all screen sizes

## 🚀 Performance Features

- **CSS-only animations**: No JavaScript animation libraries
- **Efficient state management**: Minimal re-renders
- **LocalStorage optimization**: Smart data serialization
- **Image handling**: Efficient base64 encoding for profiles
- **Fast development**: Vite's hot module replacement

## 🎨 Customization

The app uses CSS custom properties and can be easily customized by modifying the color schemes, animation timings, and glass-morphism effects in `index.css`.

## 📱 Browser Support

- Modern browsers with CSS backdrop-filter support
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers on iOS and Android

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🎉 Credits

Built with ❤️ using React and modern web technologies. Designed with friendship and community in mind.

---

**Enjoy splitting bills with your friends in style!** ✨💸🚀
