import { motion } from 'framer-motion';
import useGameStore from '../../store/gameStore';
import { GROUND_Y } from '../../utils/constants';
import './Interactable.css';

const Interactable = ({ item }) => {
  const { nearbyNPC, openChallengeModal } = useGameStore();
  const isNearby = nearbyNPC?.id === item.id;

  const handleClick = () => {
    if (item.type === 'CODING_STATION') {
      // Open challenge modal
      openChallengeModal({
        id: item.challengeId,
        title: item.label,
        type: 'coding',
      });
    }
  };

  const getIcon = () => {
    switch (item.type) {
      case 'NPC':
        return '🧙‍♂️';
      case 'CODING_STATION':
        return '💻';
      case 'GATE':
        return '🚪';
      default:
        return '❓';
    }
  };

  return (
    <motion.div
      className={`interactable ${item.type.toLowerCase()} ${isNearby ? 'nearby' : ''}`}
      style={{
        position: 'absolute',
        left: item.x,
        bottom: window.innerHeight - GROUND_Y - 80,
      }}
      onClick={handleClick}
      whileHover={{ scale: 1.1 }}
      animate={{
        y: isNearby ? [-5, 5, -5] : 0,
      }}
      transition={{
        y: { duration: 1, repeat: Infinity, ease: 'easeInOut' },
        scale: { duration: 0.2 },
      }}
    >
      <div className="interactable-icon">{getIcon()}</div>
      {isNearby && (
        <motion.div
          className="interact-prompt"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          Press E to interact
        </motion.div>
      )}
      {item.label && <div className="interactable-label">{item.label}</div>}
    </motion.div>
  );
};

export default Interactable;
