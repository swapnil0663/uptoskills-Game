import { create } from 'zustand';

const useGameStore = create((set, get) => ({
  // Player State
  player: {
    id: null,
    username: '',
    position: { x: 100, y: 0 },
    isJumping: false,
    isFacingRight: true,
    velocity: { x: 0, y: 0 },
  },

  // Game State
  currentZone: 'village', // village, forest, mountain, dungeon, castle
  gameState: 'PLAYING', // PLAYING, CHALLENGE_MODE, PAUSED, MENU
  cameraOffset: 0,
  
  // Progress
  coins: 0,
  badges: [],
  completedChallenges: [],
  
  // Current Challenge
  currentChallenge: null,
  challengeModalOpen: false,
  
  // Interactables
  nearbyNPC: null,
  
  // Actions
  setPlayerPosition: (position) =>
    set((state) => ({
      player: { ...state.player, position },
    })),

  setPlayerVelocity: (velocity) =>
    set((state) => ({
      player: { ...state.player, velocity },
    })),

  setIsJumping: (isJumping) =>
    set((state) => ({
      player: { ...state.player, isJumping },
    })),

  setIsFacingRight: (isFacingRight) =>
    set((state) => ({
      player: { ...state.player, isFacingRight },
    })),

  setCameraOffset: (offset) => set({ cameraOffset: offset }),

  setCurrentZone: (zone) => set({ currentZone: zone }),

  setGameState: (state) => set({ gameState: state }),

  addCoins: (amount) =>
    set((state) => ({
      coins: state.coins + amount,
    })),

  addBadge: (badge) =>
    set((state) => ({
      badges: [...state.badges, badge],
    })),

  completeChallenge: (challengeId) =>
    set((state) => ({
      completedChallenges: [...state.completedChallenges, challengeId],
    })),

  openChallengeModal: (challenge) =>
    set({
      currentChallenge: challenge,
      challengeModalOpen: true,
      gameState: 'CHALLENGE_MODE',
    }),

  closeChallengeModal: () =>
    set({
      currentChallenge: null,
      challengeModalOpen: false,
      gameState: 'PLAYING',
    }),

  setNearbyNPC: (npc) => set({ nearbyNPC: npc }),

  // Load player progress from API
  loadProgress: (data) =>
    set({
      player: { ...get().player, ...data.player },
      coins: data.coins,
      badges: data.badges,
      completedChallenges: data.completedChallenges,
      currentZone: data.currentZone,
    }),

  // Reset game
  resetGame: () =>
    set({
      player: {
        id: null,
        username: '',
        position: { x: 100, y: 0 },
        isJumping: false,
        isFacingRight: true,
        velocity: { x: 0, y: 0 },
      },
      currentZone: 'village',
      gameState: 'PLAYING',
      cameraOffset: 0,
      coins: 0,
      badges: [],
      completedChallenges: [],
      currentChallenge: null,
      challengeModalOpen: false,
      nearbyNPC: null,
    }),
}));

export default useGameStore;
