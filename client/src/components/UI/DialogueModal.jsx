import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useGameStore from '../../store/gameStore';
import './DialogueModal.css';

const DialogueModal = () => {
  const { nearbyNPC, gameState, setGameState } = useGameStore();
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0);
  const [videoEnded, setVideoEnded] = useState(false);
  const videoRef = useRef(null);

  const isOpen = gameState === 'DIALOGUE_MODE' && nearbyNPC;

  useEffect(() => {
    if (isOpen && nearbyNPC?.videoUrl && videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.log('Video autoplay failed:', error);
      });
    }
  }, [isOpen, nearbyNPC]);

  useEffect(() => {
    if (!isOpen) {
      setCurrentDialogueIndex(0);
      setVideoEnded(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    setGameState('PLAYING');
    setCurrentDialogueIndex(0);
    setVideoEnded(false);
  };

  const handleNext = () => {
    if (nearbyNPC.dialogues && currentDialogueIndex < nearbyNPC.dialogues.length - 1) {
      setCurrentDialogueIndex(currentDialogueIndex + 1);
    } else {
      handleClose();
    }
  };

  const handleVideoEnd = () => {
    setVideoEnded(true);
  };

  const getNPCIcon = () => {
    const npcIcons = {
      'master_guide': '🧙‍♂️',
      'village_elder': '👴',
      'state_guardian': '🛡️',
      'hook_hermit': '🧙',
      'context_keeper': '🗝️',
    };
    return npcIcons[nearbyNPC.id] || '👤';
  };

  const getNPCName = () => {
    const npcNames = {
      'master_guide': 'Master Guide',
      'village_elder': 'Village Elder',
      'state_guardian': 'State Guardian',
      'hook_hermit': 'Hook Hermit',
      'context_keeper': 'Context Keeper',
    };
    return npcNames[nearbyNPC.id] || 'NPC';
  };

  return (
    <AnimatePresence>
      <motion.div
        className="dialogue-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
      >
        <motion.div
          className="dialogue-modal"
          initial={{ scale: 0.8, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 50 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* NPC Header */}
          <div className="dialogue-header">
            <div className="npc-info">
              <span className="npc-icon">{getNPCIcon()}</span>
              <span className="npc-name">{getNPCName()}</span>
            </div>
            <button className="close-btn" onClick={handleClose}>
              ✕
            </button>
          </div>

          {/* Video Content (if present) */}
          {nearbyNPC.videoUrl && (
            <div className="dialogue-video-container">
              <video
                ref={videoRef}
                className="dialogue-video"
                src={nearbyNPC.videoUrl}
                onEnded={handleVideoEnd}
                controls
                playsInline
              />
              {!videoEnded && (
                <div className="video-hint">
                  💡 Watch the guide to learn React basics!
                </div>
              )}
            </div>
          )}

          {/* Text Dialogues (if present and no video, or video ended) */}
          {nearbyNPC.dialogues && (!nearbyNPC.videoUrl || videoEnded) && (
            <div className="dialogue-content">
              <p className="dialogue-text">
                {nearbyNPC.dialogues[currentDialogueIndex]}
              </p>
              
              {/* Progress indicator */}
              {nearbyNPC.dialogues.length > 1 && (
                <div className="dialogue-progress">
                  {currentDialogueIndex + 1} / {nearbyNPC.dialogues.length}
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="dialogue-actions">
            {nearbyNPC.dialogues && (!nearbyNPC.videoUrl || videoEnded) && (
              <>
                {currentDialogueIndex < nearbyNPC.dialogues.length - 1 ? (
                  <button className="next-btn" onClick={handleNext}>
                    Next →
                  </button>
                ) : (
                  <button className="close-action-btn" onClick={handleClose}>
                    Close
                  </button>
                )}
              </>
            )}
            
            {nearbyNPC.videoUrl && videoEnded && (
              <button className="close-action-btn" onClick={handleClose}>
                Continue Journey
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DialogueModal;
