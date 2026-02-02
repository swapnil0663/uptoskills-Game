import { useEffect, useRef } from 'react';
import useGameStore from '../store/gameStore';
import {
  GRAVITY,
  JUMP_FORCE,
  MOVE_SPEED,
  MAX_FALL_SPEED,
  GROUND_Y,
  VIEWPORT_WIDTH,
  getZoneByPosition,
  getNearbyInteractables,
} from '../utils/constants';

const useGameLoop = (keys) => {
  const {
    player,
    setPlayerPosition,
    setPlayerVelocity,
    setIsJumping,
    setIsFacingRight,
    setCameraOffset,
    setCurrentZone,
    setNearbyNPC,
    gameState,
    setGameState,
    openChallengeModal,
    nearbyNPC,
  } = useGameStore();

  const animationFrameId = useRef(null);
  const lastInteractPress = useRef(false);

  useEffect(() => {
    if (gameState !== 'PLAYING') {
      // Pause game loop if not playing
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      return;
    }

    const gameLoop = () => {
      let newVelocity = { ...player.velocity };
      let newPosition = { ...player.position };

      // Horizontal Movement
      if (keys.left) {
        newVelocity.x = -MOVE_SPEED;
        setIsFacingRight(false);
      } else if (keys.right) {
        newVelocity.x = MOVE_SPEED;
        setIsFacingRight(true);
      } else {
        newVelocity.x = 0;
      }

      // Jump
      if (keys.jump && !player.isJumping) {
        newVelocity.y = JUMP_FORCE;
        setIsJumping(true);
      }

      // Apply Gravity
      if (player.position.y < GROUND_Y || player.velocity.y < 0) {
        newVelocity.y += GRAVITY;
        if (newVelocity.y > MAX_FALL_SPEED) {
          newVelocity.y = MAX_FALL_SPEED;
        }
      } else {
        // On ground
        newVelocity.y = 0;
        newPosition.y = GROUND_Y;
        setIsJumping(false);
      }

      // Update Position
      newPosition.x += newVelocity.x;
      newPosition.y += newVelocity.y;

      // Boundaries
      if (newPosition.x < 0) newPosition.x = 0;
      if (newPosition.x > 5000) newPosition.x = 5000;

      // Ground check
      if (newPosition.y > GROUND_Y) {
        newPosition.y = GROUND_Y;
        newVelocity.y = 0;
        setIsJumping(false);
      }

      setPlayerPosition(newPosition);
      setPlayerVelocity(newVelocity);

      // Camera follows player
      const offset = Math.max(0, newPosition.x - VIEWPORT_WIDTH / 2);
      setCameraOffset(offset);

      // Zone detection
      const currentZone = getZoneByPosition(newPosition.x);
      setCurrentZone(currentZone);

      // Check for nearby interactables
      const nearby = getNearbyInteractables(newPosition.x, 80);
      if (nearby.length > 0) {
        setNearbyNPC(nearby[0]);
      } else {
        setNearbyNPC(null);
      }

      // Handle E key interaction
      if (keys.interact && !lastInteractPress.current) {
        lastInteractPress.current = true;
        
        if (nearbyNPC) {
          if (nearbyNPC.type === 'NPC') {
            // Open dialogue modal for NPCs
            setGameState('DIALOGUE_MODE');
          } else if (nearbyNPC.type === 'CODING_STATION') {
            // Open challenge modal for coding stations
            openChallengeModal({
              id: nearbyNPC.challengeId,
              title: nearbyNPC.label,
              type: 'coding',
            });
          }
        }
      } else if (!keys.interact) {
        lastInteractPress.current = false;
      }

      animationFrameId.current = requestAnimationFrame(gameLoop);
    };

    animationFrameId.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [keys, player, gameState]);

  return null;
};

export default useGameLoop;
