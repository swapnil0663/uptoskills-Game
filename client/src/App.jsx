import { useState } from 'react';
import GameContainer from './components/Game/GameContainer';
import IntroVideo from './components/UI/IntroVideo';
import './App.css';

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [showVideo, setShowVideo] = useState(false);
  const [showGame, setShowGame] = useState(false);

  const handleBeginJourney = () => {
    setShowWelcome(false);
    setShowVideo(true);
  };

  const handleVideoEnd = () => {
    setShowVideo(false);
    setShowGame(true);
  };

  // Welcome Screen
  if (showWelcome) {
    return (
      <div className="welcome-screen">
        <div className="welcome-content">
          <h1 className="game-title">⚔️ React Quest ⚔️</h1>
          <p className="game-subtitle">Learn React • Save the Village • Earn Rewards</p>
          
          <div className="story-text">
            <p>Your peaceful village is in danger!</p>
            <p>A powerful monster threatens everything you hold dear.</p>
            <p>But there is hope...</p>
            <p>Master the Ancient Art of <strong>React</strong> to defeat the darkness.</p>
          </div>

          <button className="start-btn" onClick={handleBeginJourney}>
            🎮 Begin Your Journey
          </button>

          <div className="features">
            <div className="feature">
              <div className="feature-icon">💻</div>
              <div className="feature-text">Code Challenges</div>
            </div>
            <div className="feature">
              <div className="feature-icon">🪙</div>
              <div className="feature-text">Earn Rewards</div>
            </div>
            <div className="feature">
              <div className="feature-icon">🏆</div>
              <div className="feature-text">Collect Badges</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Intro Video
  if (showVideo) {
    return <IntroVideo onVideoEnd={handleVideoEnd} />;
  }

  // Game
  if (showGame) {
    return <GameContainer />;
  }

  return null;
}

export default App;
