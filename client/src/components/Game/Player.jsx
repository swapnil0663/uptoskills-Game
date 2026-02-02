import { motion } from 'framer-motion';
import useGameStore from '../../store/gameStore';
import { PLAYER_WIDTH, PLAYER_HEIGHT } from '../../utils/constants';
import './Player.css';

const Player = () => {
  const { player } = useGameStore();

  return (
    <motion.div
      className="player"
      style={{
        position: 'absolute',
        left: player.position.x,
        bottom: window.innerHeight - player.position.y - PLAYER_HEIGHT - 100, // Adjust for viewport
        width: PLAYER_WIDTH,
        height: PLAYER_HEIGHT,
        transform: player.isFacingRight ? 'scaleX(1)' : 'scaleX(-1)',
      }}
      animate={{
        rotate: player.isJumping ? [0, 5, -5, 0] : 0,
      }}
      transition={{
        rotate: { duration: 0.3, repeat: player.isJumping ? Infinity : 0 },
      }}
    >
      {/* Simple Character Sprite */}
      <div className="player-character">
        {/* Head */}
        <div className="player-head"></div>
        {/* Body */}
        <div className="player-body"></div>
        {/* Arms */}
        <div className="player-arm player-arm-left"></div>
        <div className="player-arm player-arm-right"></div>
        {/* Legs */}
        <div className="player-leg player-leg-left"></div>
        <div className="player-leg player-leg-right"></div>
      </div>
    </motion.div>
  );
};

export default Player;
