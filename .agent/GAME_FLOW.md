# React Quest - Game Flow & Architecture

## 🎮 Game Concept
A 2D side-scrolling platformer where a hero learns React concepts to defeat monsters and save their village.

## 📖 Story Flow

### Act 1: The Village (Tutorial Zone)
**Location:** Peaceful Village
**NPCs:** 
- **Master Guide** - Your React mentor
- **Village Elder** - Gives the main quest
- **Villagers** - Provide hints and encouragement

**Story Beat:**
1. Hero wakes up in the village
2. Elder warns about the Ultimate Monster approaching
3. Guide appears and offers to train you in the "Ancient Art of React"
4. Complete tutorial challenges (JSX basics, Components)

**Challenges:**
- ✅ Challenge 1: Fix broken JSX syntax
- ✅ Challenge 2: Create your first component
- ✅ Challenge 3: Pass props correctly

**Rewards:** 
- 🪙 10 coins per challenge
- 🎖️ "React Initiate" badge
- 🔓 Unlock "The Forest Path"

---

### Act 2: The Forest (State & Props)
**Location:** Dark Forest with checkpoints
**NPCs:**
- **State Guardian** - Teaches useState
- **Props Merchant** - Teaches prop drilling

**Story Beat:**
1. Path blocked by "State Confusion Monster"
2. Guide teaches useState to defeat it
3. Forest has multiple coding stations

**Challenges:**
- ✅ useState basics - Counter component
- ✅ Conditional rendering based on state
- ✅ Props passing through components
- ✅ Event handling

**Rewards:**
- 🪙 25 coins per challenge
- 🎖️ "State Master" badge
- 🗝️ Key to the Mountain

---

### Act 3: The Mountain (Hooks & Effects)
**Location:** Steep mountain with waterfalls (useEffect)
**NPCs:**
- **Hook Hermit** - Teaches advanced hooks
- **Effect Wizard** - Teaches useEffect

**Story Beat:**
1. Mountain has "Side Effect Waterfalls"
2. Must understand useEffect to climb
3. Face "Infinite Loop Dragon" mini-boss

**Challenges:**
- ✅ useEffect with empty dependency
- ✅ useEffect with dependencies
- ✅ Cleanup functions
- ✅ Custom hooks creation
- 💀 BOSS: Fix infinite loop bug

**Rewards:**
- 🪙 50 coins per challenge
- 🎖️ "Hook Master" badge
- ⚔️ "useEffect Sword" weapon

---

### Act 4: The Dungeon (Advanced Concepts)
**Location:** Dark dungeon with Context API puzzles
**NPCs:**
- **Context Keeper** - Teaches Context API
- **Reducer Sage** - Teaches useReducer

**Story Beat:**
1. Enter the dungeon where props can't reach
2. Learn Context API to "teleport" data
3. Face "Prop Drilling Monster"

**Challenges:**
- ✅ Create Context Provider
- ✅ useContext implementation
- ✅ useReducer for complex state
- ✅ React Router navigation
- 💀 BOSS: Build working context system

**Rewards:**
- 🪙 100 coins per challenge
- 🎖️ "Context Champion" badge
- 🛡️ "Provider Shield"

---

### Act 5: The Castle (Performance & Production)
**Location:** Monster's Castle
**NPCs:**
- **Performance Knight** - Teaches optimization
- **Build Master** - Teaches production concepts

**Story Beat:**
1. Castle gates require optimized code
2. Learn useMemo, useCallback, React.memo
3. Prepare for final battle

**Challenges:**
- ✅ Optimize re-renders with React.memo
- ✅ useMemo for expensive calculations
- ✅ useCallback for function memoization
- ✅ Code splitting & lazy loading
- 💀 MINI-BOSS: Performance audit

**Rewards:**
- 🪙 150 coins per challenge
- 🎖️ "Performance Pro" badge
- 🔮 "Optimization Orb"

---

### Final Act: The Ultimate Battle
**Location:** Throne Room
**Boss:** The Ultimate Bug Monster

**Story Beat:**
1. Face the Ultimate Monster
2. Must fix a completely broken React app
3. All concepts tested together

**Final Challenge:**
- 💀💀💀 Fix a production app with:
  - State management issues
  - Performance problems
  - Missing dependencies
  - Prop type errors
  - Infinite loops
  - Memory leaks

**Victory Rewards:**
- 🏆 1000 coins
- 🎖️ "React Hero" ultimate badge
- 📜 Certificate of completion
- 🎉 Village saved animation

---

## 🎨 Game Mechanics

### Movement System
- **A/D or Arrow Keys**: Move left/right
- **Space**: Jump
- **E**: Interact with NPCs/Coding Stations

### Coding Challenge System
When player reaches a coding station:
1. **Game pauses** → Screen transitions to code editor
2. **Challenge appears** with description
3. **Monaco Editor** opens with broken code
4. **Test cases** shown on the right
5. Player fixes code and clicks "Submit"
6. **API validates** code execution
7. **Success** → Earn coins + unlock next area
8. **Failure** → Hint system + retry

### Progression System
- **Linear unlock**: Complete challenges to unlock next zone
- **Coin system**: Earn coins for customization
- **Badge collection**: Visual achievement system
- **Leaderboard**: Compare with other learners

### Save System
- **Auto-save**: Progress saved to PostgreSQL
- **Resume**: Continue from last checkpoint
- **Profile**: View all badges, coins, completed challenges

---

## 🗄️ Database Schema (PostgreSQL)

### Players Table
```sql
CREATE TABLE players (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  wallet_balance INTEGER DEFAULT 0,
  current_zone VARCHAR(50) DEFAULT 'village',
  total_score INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Challenges Table
```sql
CREATE TABLE challenges (
  id SERIAL PRIMARY KEY,
  zone VARCHAR(50) NOT NULL,
  title VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  difficulty VARCHAR(20) NOT NULL,
  starter_code TEXT NOT NULL,
  solution_code TEXT NOT NULL,
  test_cases JSONB NOT NULL,
  hints JSONB,
  coin_reward INTEGER NOT NULL,
  badge_id INTEGER,
  order_index INTEGER NOT NULL
);
```

### Player Progress Table
```sql
CREATE TABLE player_progress (
  id SERIAL PRIMARY KEY,
  player_id INTEGER REFERENCES players(id) ON DELETE CASCADE,
  challenge_id INTEGER REFERENCES challenges(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'locked', -- locked, unlocked, in_progress, completed
  attempts INTEGER DEFAULT 0,
  completed_at TIMESTAMP,
  code_submitted TEXT,
  UNIQUE(player_id, challenge_id)
);
```

### Badges Table
```sql
CREATE TABLE badges (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  icon_url VARCHAR(255),
  zone VARCHAR(50)
);
```

### Player Badges Table
```sql
CREATE TABLE player_badges (
  id SERIAL PRIMARY KEY,
  player_id INTEGER REFERENCES players(id) ON DELETE CASCADE,
  badge_id INTEGER REFERENCES badges(id) ON DELETE CASCADE,
  earned_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(player_id, badge_id)
);
```

---

## 🏗️ Tech Stack

### Frontend
- **React 18** - Game UI
- **Zustand** - Global state management
- **Framer Motion** - Animations
- **Monaco Editor** - Code editor
- **Axios** - API calls
- **React Router** - Scene navigation

### Backend
- **Node.js + Express** - REST API
- **PostgreSQL** - Database
- **JWT** - Authentication
- **VM2 or Judge0 API** - Safe code execution
- **bcrypt** - Password hashing

### DevOps
- **Vite** - Fast development
- **PM2** - Process management
- **Docker** - Containerization (optional)

---

## 🎯 MVP Features (Phase 1)

1. ✅ Character movement (left, right, jump)
2. ✅ Simple 2D world with zones
3. ✅ Collision detection for NPCs
4. ✅ Modal system for challenges
5. ✅ Monaco Editor integration
6. ✅ Code validation (basic)
7. ✅ Village + Forest zones
8. ✅ 5-10 challenges
9. ✅ Coin system
10. ✅ Save progress to database

---

## 🚀 Future Features (Phase 2+)

- 🎨 Character customization shop
- 🏆 Global leaderboard
- 👥 Multiplayer race mode
- 🎵 Background music & SFX
- 📱 Mobile responsive controls
- 🌙 Dark/Light mode themes
- 🎁 Daily challenges
- 🤝 Social sharing of achievements

---

## 📁 Folder Structure

```
uptoskills-game/
├── client/                # React frontend
│   ├── public/
│   │   ├── assets/
│   │   │   ├── characters/
│   │   │   ├── backgrounds/
│   │   │   ├── npcs/
│   │   │   └── items/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Game/
│   │   │   │   ├── GameContainer.jsx
│   │   │   │   ├── World.jsx
│   │   │   │   ├── Player.jsx
│   │   │   │   ├── NPC.jsx
│   │   │   │   ├── Interactable.jsx
│   │   │   │   └── Camera.jsx
│   │   │   ├── Challenges/
│   │   │   │   ├── ChallengeModal.jsx
│   │   │   │   ├── CodeEditor.jsx
│   │   │   │   ├── TestResults.jsx
│   │   │   │   └── HintSystem.jsx
│   │   │   ├── UI/
│   │   │   │   ├── HealthBar.jsx
│   │   │   │   ├── CoinCounter.jsx
│   │   │   │   ├── BadgeDisplay.jsx
│   │   │   │   └── ProgressBar.jsx
│   │   │   └── Auth/
│   │   │       ├── Login.jsx
│   │   │       └── Register.jsx
│   │   ├── hooks/
│   │   │   ├── useKeyboard.js
│   │   │   ├── useGameLoop.js
│   │   │   ├── useCollision.js
│   │   │   └── useProgress.js
│   │   ├── store/
│   │   │   └── gameStore.js (Zustand)
│   │   ├── utils/
│   │   │   ├── collision.js
│   │   │   └── constants.js
│   │   ├── api/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   └── global.css
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/                # Express backend
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── challengeController.js
│   │   │   ├── progressController.js
│   │   │   └── codeExecutionController.js
│   │   ├── models/
│   │   │   └── (Sequelize models)
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── challengeRoutes.js
│   │   │   └── progressRoutes.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   ├── utils/
│   │   │   └── codeValidator.js
│   │   ├── config/
│   │   │   └── database.js
│   │   └── server.js
│   ├── package.json
│   └── .env
│
└── database/
    └── init.sql           # Database initialization
```

---

This flow supports **progressive learning**, **gamification**, and **portfolio showcase**. Ready to start coding? 🚀
