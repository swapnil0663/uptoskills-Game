# ⚔️ React Quest - Learn React & Save the Village

A 2D platformer game where you learn React concepts by solving coding challenges and defeating monsters to save your village. Built with the PERN stack (PostgreSQL, Express, React, Node.js).

![Game Banner](https://via.placeholder.com/800x200/667eea/ffffff?text=React+Quest)

## 🎮 Game Concept

Your peaceful village is under threat from a powerful monster. The only way to defeat it is by mastering the **Ancient Art of React**. Journey through different zones, meet NPCs who teach you React concepts, and solve coding challenges to earn coins and badges.

## 🌟 Features

### ✅ MVP (Phase 1) - Currently Implemented
- **🎨 Beautiful Welcome Screen** with glassmorphism design
- **🏃 Character Movement System** (A/D or Arrow Keys + Space to Jump)
- **🗺️ Multiple Zones** (Village, Forest, Mountain, Dungeon, Castle)
- **👥 NPCs & Interactables** (Coding Stations, Gates)
- **💻 In-Game Code Editor** (Monaco Editor integration)
- **🎯 Coding Challenges** with hints and validation
- **🪙 Coin & Reward System**
- **📊 HUD Display** (Coins, Current Zone)
- **🎭 Animations** (Framer Motion)
- **💾 State Management** (Zustand)

### 🚀 Planned Features (Phase 2+)
- Backend API with PostgreSQL
- User authentication & save system
- More challenges (50+ total)
- Badge collection system
- Global leaderboard
- Character customization shop
- Sound effects & background music
- Mobile responsive controls
- Multiplayer race mode

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI Framework
- **Vite** - Build Tool & Dev Server
- **Zustand** - State Management
- **Framer Motion** - Animations
- **Monaco Editor** - Code Editor (VS Code)
- **Axios** - API Calls

### Backend
- **Node.js** - Runtime
- **Express** - Web Framework
- **PostgreSQL** - Database
- **Sequelize** - ORM
- **JWT** - Authentication
- **bcrypt** - Password Hashing

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- PostgreSQL (v14+)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd uptoskills-game
```

2. **Install client dependencies**
```bash
cd client
npm install
```

3. **Install server dependencies**
```bash
cd ../server
npm install
```

4. **Set up PostgreSQL database**
```bash
# Create database
createdb react_quest

# Run initialization script
psql -d react_quest -f ../database/init.sql
```

5. **Configure environment variables**
```bash
cd server
cp .env.example .env
# Edit .env with your database credentials
```

6. **Start the development servers**

**Terminal 1 - Frontend:**
```bash
cd client
npm run dev
```

**Terminal 2 - Backend (when ready):**
```bash
cd server
npm run dev
```

7. **Open the game**
   - Navigate to `http://localhost:5173`
   - Click "Begin Your Journey"
   - Use **A/D** or **Arrow Keys** to move
   - Press **Space** to jump
   - Press **E** to interact with NPCs and coding stations

## 🎯 Game Flow

### Zone 1: The Village (Tutorial)
- Meet the **Village Elder** and **Master Guide**
- Learn JSX basics
- Create your first component
- **Challenges:**
  1. Fix Broken JSX
  2. Create First Component
  3. Pass Props Correctly

### Zone 2: The Forest (State & Props)
- Meet the **State Guardian**
- Learn `useState` hook
- Master conditional rendering
- **Challenges:**
  4. useState Counter
  5. Conditional Rendering
  6. Event Handling

### Zone 3: The Mountain (Hooks & Effects)
- Meet the **Hook Hermit**
- Learn `useEffect`
- Defeat the **Infinite Loop Dragon**
- **Challenges:**
  7. useEffect Basics
  8. Dependency Arrays
  9. Cleanup Functions

### Zone 4: The Dungeon (Advanced Concepts)
- Meet the **Context Keeper**
- Learn Context API & useReducer
- **Challenges:**
  10. Create Context
  11. useReducer Implementation
  12. React Router

### Zone 5: The Castle (Performance)
- Meet the **Performance Knight**
- Learn optimization techniques
- **Final Boss:** Fix a broken production app

## 📁 Project Structure

```
uptoskills-game/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Game/
│   │   │   │   ├── GameContainer.jsx
│   │   │   │   ├── World.jsx
│   │   │   │   ├── Player.jsx
│   │   │   │   └── Interactable.jsx
│   │   │   └── Challenges/
│   │   │       └── ChallengeModal.jsx
│   │   ├── hooks/
│   │   │   ├── useKeyboard.js
│   │   │   └── useGameLoop.js
│   │   ├── store/
│   │   │   └── gameStore.js (Zustand)
│   │   ├── utils/
│   │   │   └── constants.js
│   │   └── App.jsx
│   └── package.json
│
├── server/                 # Express backend
│   ├── server.js
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   └── package.json
│
├── database/
│   └── init.sql
│
└── .agent/
    └── GAME_FLOW.md
```

## 🎮 Controls

| Key | Action |
|-----|--------|
| **A** or **←** | Move Left |
| **D** or **→** | Move Right |
| **Space** | Jump |
| **E** | Interact with NPCs/Coding Stations |

## 🎨 Design Philosophy

This game follows modern web design principles:
- **Glassmorphism** for UI elements
- **Gradient backgrounds** for visual appeal
- **Smooth animations** using Framer Motion
- **Responsive design** (desktop-first, mobile coming soon)
- **Accessible color palettes** (high contrast)

## 🔧 Development

### Adding New Challenges

Edit `client/src/components/Challenges/ChallengeModal.jsx` and add to `CHALLENGES_DATA`:

```javascript
{
  id: 3,
  title: 'Your Challenge Title',
  description: 'Challenge description',
  starterCode: '// Starting code here',
  solution: '// Expected solution',
  hints: ['Hint 1', 'Hint 2'],
  coinReward: 20,
}
```

### Adding New NPCs

Edit `client/src/utils/constants.js` and add to `INTERACTABLES`:

```javascript
{
  id: 'new_npc',
  type: 'NPC',
  zone: 'village',
  x: 300,
  y: GROUND_Y,
  dialogues: ['Hello!', 'Welcome to React Quest!'],
}
```

## 🐛 Known Issues

- Browser preview temporarily unavailable (Playwright setup issue)
- Backend API routes not yet connected
- Database integration pending
- Code validation is currently client-side only

## 📝 Todo

- [ ] Connect frontend to backend API
- [ ] Implement user authentication
- [ ] Add more challenges (currently 2, goal: 50+)
- [ ] Implement badge system
- [ ] Add sound effects
- [ ] Create leaderboard
- [ ] Mobile responsive controls
- [ ] Add character customization
- [ ] Implement save/load system

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for learning!

## 🎓 Learning Resources

This game teaches:
- ✅ JSX Syntax
- ✅ Components & Props
- ✅ useState Hook
- ✅ useEffect Hook
- ✅ Event Handling
- ✅ Conditional Rendering
- ⏳ Context API (coming soon)
- ⏳ useReducer (coming soon)
- ⏳ React Router (coming soon)
- ⏳ Performance Optimization (coming soon)

## 🌐 Deployment

### Frontend (Vercel)
```bash
cd client
vercel deploy
```

### Backend (Railway/Render)
```bash
cd server
# Follow Railway or Render deployment guides
```

---

**Made with ❤️ for React learners everywhere**

*Remember: The best way to learn is by doing. Happy coding, hero!* 🚀
