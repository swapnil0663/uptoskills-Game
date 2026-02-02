// Game Constants

// Physics
export const GRAVITY = 0.6;
export const JUMP_FORCE = -12;
export const MOVE_SPEED = 5;
export const MAX_FALL_SPEED = 15;

// Player
export const PLAYER_WIDTH = 64;
export const PLAYER_HEIGHT = 64;
export const GROUND_Y = 400; // Ground level

// World
export const WORLD_WIDTH = 5000;
export const VIEWPORT_WIDTH = window.innerWidth;
export const VIEWPORT_HEIGHT = 600;

// Zones & Checkpoints
export const ZONES = {
  VILLAGE: {
    name: 'village',
    startX: 0,
    endX: 1000,
    background: '#87CEEB', // Sky blue
    ground: '#90EE90', // Light green
  },
  FOREST: {
    name: 'forest',
    startX: 1000,
    endX: 2000,
    background: '#2F4F4F', // Dark slate gray
    ground: '#228B22', // Forest green
  },
  MOUNTAIN: {
    name: 'mountain',
    startX: 2000,
    endX: 3000,
    background: '#708090', // Slate gray
    ground: '#A9A9A9', // Dark gray
  },
  DUNGEON: {
    name: 'dungeon',
    startX: 3000,
    endX: 4000,
    background: '#1C1C1C', // Almost black
    ground: '#4B4B4B', // Dark gray
  },
  CASTLE: {
    name: 'castle',
    startX: 4000,
    endX: 5000,
    background: '#2F2F4F', // Dark purple
    ground: '#6A5ACD', // Slate blue
  },
};

// Interactables (NPCs, Coding Stations, etc.)
export const INTERACTABLES = [
  // VILLAGE
  {
    id: 'village_elder',
    type: 'NPC',
    zone: 'village',
    x: 200,
    y: GROUND_Y,
    dialogues: [
      'Welcome, brave hero! Our village is in grave danger.',
      'A terrible monster threatens our peace.',
      'Seek the Guide - they can teach you the Ancient Art of React!',
    ],
  },
  {
    id: 'master_guide',
    type: 'NPC',
    zone: 'village',
    x: 400,
    y: GROUND_Y,
    videoUrl: '/React_first_guide.mp4',  // Video tutorial for first-time players
    dialogues: [
      'Greetings, traveler. I am the Master Guide.',
      'To defeat the monster, you must master React.',
      'Let us begin your training...',
    ],
  },
  {
    id: 'village_challenge_1',
    type: 'CODING_STATION',
    zone: 'village',
    x: 600,
    y: GROUND_Y,
    challengeId: 1,
    label: 'Fix the JSX',
  },
  {
    id: 'village_gate',
    type: 'GATE',
    zone: 'village',
    x: 950,
    y: GROUND_Y,
    requiredChallenges: [1, 2, 3],
    leadsTo: 'forest',
  },

  // FOREST
  {
    id: 'state_guardian',
    type: 'NPC',
    zone: 'forest',
    x: 1200,
    y: GROUND_Y,
    dialogues: [
      'Halt! I am the State Guardian.',
      'To pass, you must understand the power of useState.',
    ],
  },
  {
    id: 'forest_challenge_1',
    type: 'CODING_STATION',
    zone: 'forest',
    x: 1400,
    y: GROUND_Y,
    challengeId: 4,
    label: 'useState Counter',
  },

  // More interactables for other zones...
];

// Collision Detection Helpers
export const isColliding = (rect1, rect2) => {
  return (
    rect1.x < rect2.x + rect2.width &&
    rect1.x + rect1.width > rect2.x &&
    rect1.y < rect2.y + rect2.height &&
    rect1.y + rect1.height > rect2.y
  );
};

export const getZoneByPosition = (x) => {
  for (const zone of Object.values(ZONES)) {
    if (x >= zone.startX && x < zone.endX) {
      return zone.name;
    }
  }
  return 'village';
};

export const getNearbyInteractables = (playerX, range = 100) => {
  return INTERACTABLES.filter(
    (item) => Math.abs(item.x - playerX) < range
  );
};
