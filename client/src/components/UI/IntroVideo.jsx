import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './IntroVideo.css';

const IntroVideo = ({ onVideoEnd }) => {
  const videoRef = useRef(null);
  const [canSkip, setCanSkip] = useState(false);

  useEffect(() => {
    // Allow skipping after 2 seconds
    const timer = setTimeout(() => {
      setCanSkip(true);
    }, 2000);

    // Auto-play video
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.log('Video autoplay failed:', error);
      });
    }

    return () => clearTimeout(timer);
  }, []);

  const handleSkip = () => {
    if (canSkip && onVideoEnd) {
      onVideoEnd();
    }
  };

  const handleVideoEnd = () => {
    if (onVideoEnd) {
      onVideoEnd();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="intro-video-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Video Player */}
        <video
          ref={videoRef}
          className="intro-video"
          src="/React.mp4"
          onEnded={handleVideoEnd}
          playsInline
          muted={false}
        />

        {/* Skip Button */}
        <AnimatePresence>
          {canSkip && (
            <motion.button
              className="skip-button"
              onClick={handleSkip}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Skip Intro →
            </motion.button>
          )}
        </AnimatePresence>

        {/* Loading Indicator */}
        <div className="loading-indicator">
          <div className="spinner"></div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default IntroVideo;
