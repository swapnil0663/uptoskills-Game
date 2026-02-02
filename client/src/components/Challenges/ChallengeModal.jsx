import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Editor from '@monaco-editor/react';
import useGameStore from '../../store/gameStore';
import './ChallengeModal.css';

// Mock challenges data (will be fetched from API later)
const CHALLENGES_DATA = {
  1: {
    id: 1,
    title: 'Fix the Broken JSX',
    description:
      'The village gate is broken! The JSX syntax has errors. Fix it to pass through.',
    starterCode: `function Welcome() {
  return (
    <div
      <h1>Welcome to the Village</h1>
      <p>Fix this JSX to proceed!
    </div>
  );
}

export default Welcome;`,
    solution: `function Welcome() {
  return (
    <div>
      <h1>Welcome to the Village</h1>
      <p>Fix this JSX to proceed!</p>
    </div>
  );
}

export default Welcome;`,
    hints: [
      'Check for missing closing tags',
      'Make sure all JSX elements are properly closed',
      'The <p> tag is missing a closing tag',
    ],
    coinReward: 10,
  },
  2: {
    id: 2,
    title: 'Create Your First Component',
    description: 'The Guide wants you to create a simple Button component.',
    starterCode: `// Create a Button component that accepts a 'text' prop
// and displays it inside a <button> element

function Button() {
  // Your code here
}

export default Button;`,
    solution: `function Button({ text }) {
  return <button>{text}</button>;
}

export default Button;`,
    hints: [
      'Components accept props as parameters',
      'Use destructuring to extract the text prop',
      'Return JSX with a button element',
    ],
    coinReward: 15,
  },
  // Add more challenges...
};

const ChallengeModal = () => {
  const { currentChallenge, challengeModalOpen, closeChallengeModal, addCoins, completeChallenge } = useGameStore();
  const [code, setCode] = useState('');
  const [feedback, setFeedback] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);

  if (!challengeModalOpen || !currentChallenge) return null;

  const challengeData = CHALLENGES_DATA[currentChallenge.id];

  const handleEditorMount = (editor, monaco) => {
    setCode(challengeData.starterCode);
  };

  const handleSubmit = () => {
    // Simple validation (in production, send to backend)
    const normalizedCode = code.trim().replace(/\s+/g, ' ');
    const normalizedSolution = challengeData.solution.trim().replace(/\s+/g, ' ');

    if (normalizedCode === normalizedSolution) {
      setFeedback('✅ Success! Challenge completed!');
      addCoins(challengeData.coinReward);
      completeChallenge(challengeData.id);
      
      setTimeout(() => {
        closeChallengeModal();
        setFeedback('');
      }, 2000);
    } else {
      setFeedback('❌ Not quite right. Try again or use a hint!');
    }
  };

  const handleHint = () => {
    setShowHint(true);
  };

  const nextHint = () => {
    if (hintIndex < challengeData.hints.length - 1) {
      setHintIndex(hintIndex + 1);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="challenge-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="challenge-modal"
          initial={{ scale: 0.8, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 50 }}
        >
          {/* Header */}
          <div className="challenge-header">
            <h2>{challengeData.title}</h2>
            <button className="close-btn" onClick={closeChallengeModal}>
              ✕
            </button>
          </div>

          {/* Description */}
          <div className="challenge-description">
            <p>{challengeData.description}</p>
            <div className="challenge-reward">
              🪙 Reward: {challengeData.coinReward} coins
            </div>
          </div>

          {/* Code Editor */}
          <div className="editor-container">
            <Editor
              height="300px"
              defaultLanguage="javascript"
              defaultValue={challengeData.starterCode}
              theme="vs-dark"
              onChange={(value) => setCode(value || '')}
              onMount={handleEditorMount}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                roundedSelection: true,
                scrollBeyondLastLine: false,
                automaticLayout: true,
              }}
            />
          </div>

          {/* Feedback */}
          {feedback && (
            <motion.div
              className={`feedback ${feedback.includes('✅') ? 'success' : 'error'}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {feedback}
            </motion.div>
          )}

          {/* Hints */}
          {showHint && (
            <motion.div
              className="hint-box"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
            >
              <strong>💡 Hint {hintIndex + 1}:</strong> {challengeData.hints[hintIndex]}
              {hintIndex < challengeData.hints.length - 1 && (
                <button className="next-hint-btn" onClick={nextHint}>
                  Next Hint →
                </button>
              )}
            </motion.div>
          )}

          {/* Actions */}
          <div className="challenge-actions">
            <button className="hint-btn" onClick={handleHint}>
              💡 Get Hint
            </button>
            <button className="submit-btn" onClick={handleSubmit}>
              🚀 Submit Code
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ChallengeModal;
