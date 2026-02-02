# 🧙‍♂️ NPC Video Tutorial Guide - Master Guide

## What We Just Added ✅

The **Master Guide** NPC now shows a **video tutorial** when you interact with him! This is the first interactive NPC with video-based learning.

---

## 🎮 How It Works

### User Flow
```
1. Walk to Master Guide (🧙‍♂️ at x=400 in Village)
        ↓
   "Press E to interact" prompt appears
        ↓
2. Press E key
        ↓
   Dialogue Modal opens with video
        ↓
3. Watch "React_first_guide.mp4" tutorial
        ↓
   Video has controls (play, pause, volume)
        ↓
4. After video ends (or during)
        ↓
   Click "Continue Journey" to close
        ↓
   Back to game!
```

---

## 📁 Files Created/Updated

### New Files Created ✅

1. **DialogueModal.jsx** (`client/src/components/UI/DialogueModal.jsx`)
   - Displays NPC dialogues and videos
   - Shows NPC name and icon
   - Video player with controls
   - Progress indicator for multi-dialogue NPCs
   - Smooth animations

2. **DialogueModal.css** (`client/src/components/UI/DialogueModal.css`)
   - Modern modal styling
   - Video player container
   - NPC header with icon
   - Action buttons
   - Mobile responsive

### Files Updated ✅

3. **constants.js** - Added `videoUrl` to Master Guide
4. **useGameLoop.js** - Added E key interaction handling
5. **GameContainer.jsx** - Added DialogueModal component
6. **gameStore.js** - Already had `DIALOGUE_MODE` support

---

## 🎬 Video Integration Details

### Master Guide Configuration
```javascript
{
  id: 'master_guide',
  type: 'NPC',
  zone: 'village',
  x: 400,
  y: GROUND_Y,
  videoUrl: '/React_first_guide.mp4',  // ← NEW!
  dialogues: [
    'Greetings, traveler. I am the Master Guide.',
    'To defeat the monster, you must master React.',
    'Let us begin your training...',
  ],
}
```

### Video File
- **Location**: `client/public/React_first_guide.mp4`
- **Access URL**: `http://localhost:5173/React_first_guide.mp4`
- **Type**: Tutorial/Educational video
- **Controls**: User can play, pause, adjust volume

---

## 🎮 Interaction System

### E Key Detection
When you press E near an NPC:
1. **Game Loop** detects `keys.interact === true`
2. Checks if `nearbyNPC` exists
3. If NPC has `type === 'NPC'`:
   - Sets game state to `DIALOGUE_MODE`
   - DialogueModal component renders
4. If NPC has `type === 'CODING_STATION'`:
   - Opens ChallengeModal instead

### Game State Flow
```javascript
PLAYING
  ↓ (Press E near NPC)
DIALOGUE_MODE
  ↓ (Close modal)
PLAYING
```

---

## 🎨 DialogueModal Features

### Video Mode (if NPC has videoUrl)
- **Fullwidth video player** with HTML5 controls
- **Hint text**: "💡 Watch the guide to learn React basics!"
- **Continue button**: Appears immediately (can skip or watch)

### Text Mode (if NPC has dialogues only)
- **Text display**: Shows current dialogue
- **Progress indicator**: "2 / 3"
- **Next button**: Cycles through dialogues
- **Close button**: On last dialogue

### Hybrid Mode (both video and dialogues)
- Shows video **first**
- After video ends, shows text dialogues
- User can navigate through both

---

## 🎯 Testing the Feature

### Step-by-Step Test
1. **Start the game**: http://localhost:5173
2. **Click "Begin Your Journey"**
3. **Watch intro video** (or skip)
4. **Game starts** - you're in the village
5. **Move right** (D or →) to x=400
6. **See Master Guide**: 🧙‍♂️ appears
7. **"Press E to interact"** prompt shows
8. **Press E**
9. **Modal opens** with:
   - Header: "🧙‍♂️ Master Guide"
   - Video player showing React_first_guide.mp4
   - Hint: "💡 Watch the guide to learn React basics!"
10. **Watch or skip video**
11. **Click "Continue Journey"**
12. **Back to game**

---

## 🎬 Video vs Text NPCs

### Master Guide (Video Tutorial)
```javascript
{
  id: 'master_guide',
  videoUrl: '/React_first_guide.mp4',  // Has video
  dialogues: [...],                    // Also has text
}
```
**Behavior**: Shows video first, then dialogues

### Village Elder (Text Only)
```javascript
{
  id: 'village_elder',
  dialogues: [                         // Only text
    'Welcome, brave hero!',
    'Our village is in danger.',
  ],
}
```
**Behavior**: Shows text dialogues only, no video

---

## 🔧 Customization Options

### Add Video to Any NPC
In `constants.js`, add `videoUrl` property:
```javascript
{
  id: 'your_npc',
  type: 'NPC',
  videoUrl: '/your_video.mp4',  // ← Add this
  dialogues: [...],
}
```

### Change Video Hint Text
In `DialogueModal.jsx`:
```jsx
<div className="video-hint">
  💡 Your custom hint text here!
</div>
```

### Remove Video Controls
In `DialogueModal.jsx`:
```jsx
<video
  controls={false}  // Remove controls
  ...
/>
```

### Auto-Close After Video
In `DialogueModal.jsx`, modify `handleVideoEnd`:
```javascript
const handleVideoEnd = () => {
  setVideoEnded(true);
  // Auto-close after 2 seconds
  setTimeout(() => {
    handleClose();
  }, 2000);
};
```

---

## 🎭 NPC Icons & Names

### Current NPCs
```javascript
'master_guide': '🧙‍♂️' → "Master Guide"
'village_elder': '👴' → "Village Elder"
'state_guardian': '🛡️' → "State Guardian"
'hook_hermit': '🧙' → "Hook Hermit"
'context_keeper': '🗝️' → "Context Keeper"
```

To add new NPC icon/name, edit `DialogueModal.jsx`:
```javascript
const npcIcons = {
  'your_npc_id': '🎭',  // Your emoji
};

const npcNames = {
  'your_npc_id': 'Your NPC Name',
};
```

---

## 🎬 Adding More Tutorial Videos

### For State Guardian (Forest)
```javascript
{
  id: 'state_guardian',
  type: 'NPC',
  zone: 'forest',
  x: 1200,
  videoUrl: '/react_useState_guide.mp4',  // Add useState video
  dialogues: [...],
}
```

### For Hook Hermit (Mountain)
```javascript
{
  id: 'hook_hermit',
  type: 'NPC',
  zone: 'mountain',
  videoUrl: '/react_useEffect_guide.mp4',  // Add useEffect video
  dialogues: [...],
}
```

Just place your video files in `client/public/` and reference them!

---

## ✅ What Works Now

- ✅ **E key interaction** - Press E to talk to NPCs
- ✅ **Video tutorials** - Master Guide shows React_first_guide.mp4
- ✅ **Text dialogues** - NPCs can show text messages
- ✅ **Hybrid mode** - Video + text dialogues together
- ✅ **Game state management** - Pauses game during dialogue
- ✅ **Smooth transitions** - Fade in/out animations
- ✅ **Video controls** - User can pause, play, adjust volume
- ✅ **Mobile responsive** - Works on all screen sizes

---

## 🎯 Next Steps (Optional Enhancements)

### 1. Subtitles
Add subtitle tracks to videos:
```jsx
<video ...>
  <track 
    kind="subtitles" 
    src="/subtitles/react_guide_en.vtt" 
    srclang="en" 
    label="English"
  />
</video>
```

### 2. Video Progress Saving
Track which videos user has watched:
```javascript
completedVideos: ['react_first_guide', ...]
```

### 3. Quiz After Video
Show coding challenge after tutorial:
```javascript
if (videoEnded && npc.postVideoChallenge) {
  openChallengeModal(npc.postVideoChallenge);
}
```

### 4. Interactive Video Chapters
Add chapter markers to jump to specific sections.

---

## 🎮 Game Flow with NPCs

```
Village Start
    ↓
Walk to Village Elder (x=200)
    ↓
Press E → Text dialogue about danger
    ↓
Walk to Master Guide (x=400)
    ↓
Press E → Video tutorial (React basics)
    ↓
Walk to Coding Station (x=600)
    ↓
Press E → Coding challenge (Fix JSX)
    ↓
Continue journey!
```

---

## 🎉 You Now Have

**A complete NPC interaction system with:**
- ✅ Video-based tutorials
- ✅ Text-based dialogues
- ✅ Smooth modal animations
- ✅ Game state management
- ✅ Multiple interaction types
- ✅ Educational content delivery

**Master Guide now teaches React through video!** 🧙‍♂️🎬

---

**Test it now**: Visit http://localhost:5173, start the game, and press E when you reach the Master Guide! 🎮
