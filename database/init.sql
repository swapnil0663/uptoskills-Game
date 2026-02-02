-- React Quest Database Schema

-- Create database (run this first)
-- CREATE DATABASE react_quest;

-- Connect to database
-- \c react_quest;

-- Players Table
CREATE TABLE IF NOT EXISTS players (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  wallet_balance INTEGER DEFAULT 0,
  current_zone VARCHAR(50) DEFAULT 'village',
  total_score INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Challenges Table
CREATE TABLE IF NOT EXISTS challenges (
  id SERIAL PRIMARY KEY,
  zone VARCHAR(50) NOT NULL,
  title VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  difficulty VARCHAR(20) NOT NULL,
  starter_code TEXT NOT NULL,
  solution_code TEXT NOT NULL,
  test_cases JSONB NOT NULL,
  hints JSONB,
  coin_reward INTEGER NOT NULL,
  badge_id INTEGER,
  order_index INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Player Progress Table
CREATE TABLE IF NOT EXISTS player_progress (
  id SERIAL PRIMARY KEY,
  player_id INTEGER REFERENCES players(id) ON DELETE CASCADE,
  challenge_id INTEGER REFERENCES challenges(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'locked', -- locked, unlocked, in_progress, completed
  attempts INTEGER DEFAULT 0,
  completed_at TIMESTAMP,
  code_submitted TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(player_id, challenge_id)
);

-- Badges Table
CREATE TABLE IF NOT EXISTS badges (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  icon_url VARCHAR(255),
  zone VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Player Badges Table
CREATE TABLE IF NOT EXISTS player_badges (
  id SERIAL PRIMARY KEY,
  player_id INTEGER REFERENCES players(id) ON DELETE CASCADE,
  badge_id INTEGER REFERENCES badges(id) ON DELETE CASCADE,
  earned_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(player_id, badge_id)
);

-- Insert Sample Challenges
INSERT INTO challenges (zone, title, description, difficulty, starter_code, solution_code, test_cases, hints, coin_reward, order_index) VALUES
(
  'village',
  'Fix the Broken JSX',
  'The village gate is broken! The JSX syntax has errors. Fix it to pass through.',
  'easy',
  'function Welcome() {
  return (
    <div
      <h1>Welcome to the Village</h1>
      <p>Fix this JSX to proceed!
    </div>
  );
}

export default Welcome;',
  'function Welcome() {
  return (
    <div>
      <h1>Welcome to the Village</h1>
      <p>Fix this JSX to proceed!</p>
    </div>
  );
}

export default Welcome;',
  '[]'::jsonb,
  '["Check for missing closing tags", "Make sure all JSX elements are properly closed", "The <p> tag is missing a closing tag"]'::jsonb,
  10,
  1
),
(
  'village',
  'Create Your First Component',
  'The Guide wants you to create a simple Button component.',
  'easy',
  '// Create a Button component that accepts a ''text'' prop
// and displays it inside a <button> element

function Button() {
  // Your code here
}

export default Button;',
  'function Button({ text }) {
  return <button>{text}</button>;
}

export default Button;',
  '[]'::jsonb,
  '["Components accept props as parameters", "Use destructuring to extract the text prop", "Return JSX with a button element"]'::jsonb,
  15,
  2
);

-- Insert Sample Badges
INSERT INTO badges (name, description, zone) VALUES
('React Initiate', 'Completed first React challenge', 'village'),
('Component Creator', 'Created your first component', 'village'),
('State Master', 'Mastered useState hook', 'forest'),
('Hook Expert', 'Mastered all basic hooks', 'mountain');

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_player_progress_player_id ON player_progress(player_id);
CREATE INDEX IF NOT EXISTS idx_player_progress_challenge_id ON player_progress(challenge_id);
CREATE INDEX IF NOT EXISTS idx_challenges_zone ON challenges(zone);
CREATE INDEX IF NOT EXISTS idx_player_badges_player_id ON player_badges(player_id);

-- Grant permissions (adjust username as needed)
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO your_username;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO your_username;
