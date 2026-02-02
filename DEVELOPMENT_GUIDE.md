# 🚀 React Quest - Development Guide

## Current Status ✅

### What's Working
- ✅ **Frontend Game Engine** - Character moves, jumps, and interacts with world
- ✅ **Multi-Zone System** - Village, Forest, Mountain, Dungeon, Castle
- ✅ **NPC System** - Interactable characters with proximity detection
- ✅ **Coding Challenge Modal** - Monaco Editor integration
- ✅ **State Management** - Zustand store for game state
- ✅ **HUD System** - Displays coins, current zone
- ✅ **Physics System** - Gravity, jumping, collision detection
- ✅ **Animation System** - Framer Motion for smooth transitions
- ✅ **Backend Server** - Express server running on port 5000
- ✅ **Database Schema** - PostgreSQL tables defined

### What's Next (In Priority Order)

## Phase 1: Core Gameplay (Next 2-3 Days)

### 1. Fix Character-NPC Interaction
**File:** `client/src/hooks/useGameLoop.js`

Currently, the 'E' key interaction isn't wired up. Add this to the game loop:

```javascript
// In useGameLoop.js, after checking nearby interactables
if (keys.interact && nearbyNPC) {
  if (nearbyNPC.type === 'CODING_STATION') {
    openChallengeModal({
      id: nearbyNPC.challengeId,
      title: nearbyNPC.label,
      type: 'coding',
    });
  } else if (nearbyNPC.type === 'NPC') {
    // Show dialogue (create DialogueModal component)
  }
}
```

### 2. Add More Challenges
**File:** `client/src/components/Challenges/ChallengeModal.jsx`

Add challenges 3-10 to `CHALLENGES_DATA`:
- Challenge 3: Props Passing
- Challenge 4: useState Counter
- Challenge 5: Conditional Rendering
- Challenge 6: Event Handling
- Challenge 7: useEffect Basics
- Challenge 8: useEffect Dependencies
- Challenge 9: Cleanup Functions
- Challenge 10: Custom Hook

### 3. Implement Dialogue System
**Create:** `client/src/components/UI/DialogueModal.jsx`

When player interacts with NPCs, show their dialogues in a modal:
```jsx
<DialogueModal 
  npc={currentNPC}
  dialogues={currentNPC.dialogues}
  onClose={() => setCurrentNPC(null)}
/>
```

### 4. Add Walk Animation
**File:** `client/src/components/Game/Player.jsx`

Add walking class when player is moving:
```jsx
className={`player ${player.velocity.x !== 0 ? 'walking' : ''}`}
```

The CSS animation is already defined!

## Phase 2: Backend Integration (Next Week)

### 5. Create Database Models
**Create:** `server/src/models/`
- `Player.js` - Sequelize model
- `Challenge.js`
- `Progress.js`
- `Badge.js`

### 6. Build API Routes
**Create:** `server/src/routes/`

**Auth Routes** (`authRoutes.js`):
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

**Challenge Routes** (`challengeRoutes.js`):
- `GET /api/challenges` - Get all challenges
- `GET /api/challenges/:zone` - Get challenges by zone
- `POST /api/challenges/:id/submit` - Submit code for validation

**Progress Routes** (`progressRoutes.js`):
- `GET /api/progress` - Get player progress
- `POST /api/progress/save` - Save progress
- `GET /api/progress/badges` - Get earned badges

### 7. Code Validation System
**Create:** `server/src/utils/codeValidator.js`

Use one of these approaches:
- **Option A:** VM2 (simple, runs locally)
- **Option B:** Judge0 API (robust, cloud-based)

```javascript
// Example with VM2
const { VM } = require('vm2');

function validateCode(code, testCases) {
  const vm = new VM({ timeout: 1000 });
  try {
    const result = vm.run(code);
    // Run test cases
    return { success: true, result };
  } catch (error) {
    return { success: false, error: error.message };
  }
}
```

### 8. Connect Frontend to Backend
**Create:** `client/src/api/api.js`

```javascript
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
};

export const challengeAPI = {
  getAll: () => API.get('/challenges'),
  submit: (id, code) => API.post(`/challenges/${id}/submit`, { code }),
};

export const progressAPI = {
  get: () => API.get('/progress'),
  save: (data) => API.post('/progress/save', data),
};
```

## Phase 3: Polish & Features (Next 2 Weeks)

### 9. Badge System
- Display earned badges in HUD
- Badge collection modal
- Visual feedback when earning badges

### 10. Sound Effects
- Jump sound
- Coin collection sound
- Challenge complete sound
- Background music for each zone

### 11. Character Customization
- Shop modal
- Spend coins to buy skins, colors, accessories
- Save customization to database

### 12. Leaderboard
- Global ranking by total score
- Zone-specific rankings
- Friends leaderboard

## 🎨 Quick Wins (Do Anytime)

### Add Background Parallax
**File:** `client/src/components/Game/World.jsx`

Add clouds, trees, mountains that scroll at different speeds for depth.

### Add Particle Effects
When earning coins or completing challenges, add particle explosions.

### Add Gate Logic
**File:** `client/src/utils/constants.js`

The gate at x=950 should check if challenges 1-3 are completed:
```javascript
const canPassGate = completedChallenges.includes(1) && 
                    completedChallenges.includes(2) && 
                    completedChallenges.includes(3);
if (!canPassGate) {
  // Show "Complete all village challenges first!" message
  // Block movement past x=950
}
```

### Add Mobile Controls
Touch buttons for left, right, jump on mobile screens.

## 🐛 Bug Fixes Needed

1. **Player can fall through ground** - Add better ground collision
2. **Camera doesn't center on player** - Adjust offset calculation
3. **Challenge modal can be closed mid-challenge** - Add confirmation
4. **No feedback when near interactable** - Already has "Press E" but could be more visible

## 📊 Metrics to Track

Once backend is connected, track:
- Average time per challenge
- Most failed challenges
- Completion rate per zone
- Total active players
- Average session duration

## 🎯 MVP Launch Checklist

- [ ] 10+ challenges working
- [ ] All 5 zones accessible
- [ ] User registration/login
- [ ] Progress saving
- [ ] Basic badge system
- [ ] Code validation working
- [ ] Sound effects
- [ ] Mobile responsive
- [ ] Tutorial/onboarding
- [ ] Leaderboard

## 💡 Future Ideas (Post-MVP)

- **Multiplayer Race Mode** - Compete to solve challenges fastest
- **Daily Challenges** - New challenge every day
- **Story Mode** - Narrative cutscenes between zones
- **Boss Battles** - Fix complex broken apps
- **Achievements** - 50+ achievements to unlock
- **Social Sharing** - Share progress on social media
- **AI Code Review** - Get hints from AI when stuck
- **Community Challenges** - User-submitted challenges

## 🛠️ Development Tips

### Testing Game Loop
```javascript
console.log('Player:', player.position);
console.log('Velocity:', player.velocity);
console.log('Nearby:', nearbyNPC);
```

### Debugging Collisions
Add visual collision boxes:
```css
.player::after {
  content: '';
  position: absolute;
  border: 2px solid red;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}
```

### Performance Profiling
Use React DevTools Profiler to find slow components.

---

**Good luck, developer! You're building something awesome! 🚀**
