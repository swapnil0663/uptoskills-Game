import useKeyboard from '../../hooks/useKeyboard';
import useGameLoop from '../../hooks/useGameLoop';
import useGameStore from '../../store/gameStore';
import World from './World';
import Player from './Player';
import ChallengeModal from '../Challenges/ChallengeModal';
import DialogueModal from '../UI/DialogueModal';
import './GameContainer.css';

const GameContainer = () => {
  const keys = useKeyboard();
  useGameLoop(keys);

  const { coins, currentZone, nearbyNPC } = useGameStore();

  return (
    <div className="game-container">
      {/* HUD */}
      <div className="hud">
        <div className="hud-item coins">
          <span className="coin-icon">🪙</span>
          <span className="coin-count">{coins}</span>
        </div>
        <div className="hud-item zone">
          <span className="zone-icon">📍</span>
          <span className="zone-name">{currentZone.toUpperCase()}</span>
        </div>
      </div>

      {/* Controls Help */}
      <div className="controls-help">
        <div>A/D or ← → : Move</div>
        <div>SPACE: Jump</div>
        {nearbyNPC && <div>E: Interact</div>}
      </div>

      {/* Game World */}
      <div className="viewport">
        <World>
          <Player />
        </World>
      </div>

      {/* Modals */}
      <ChallengeModal />
      <DialogueModal />
    </div>
  );
};

export default GameContainer;
