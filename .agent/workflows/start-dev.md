---
description: Start both frontend and backend development servers
---

# Start React Quest Development Servers

This workflow starts both the frontend (React + Vite) and backend (Express) servers for local development.

## Steps:

### 1. Start the Frontend Server
Open a terminal and run:
```bash
cd client
npm run dev
```
The frontend will be available at: http://localhost:5173

### 2. Start the Backend Server
Open another terminal and run:
```bash
cd server
npm run dev
```
The backend API will be available at: http://localhost:5000

### 3. Access the Game
- Open your browser and navigate to `http://localhost:5173`
- Click "Begin Your Journey" to start playing
- Use A/D or Arrow Keys to move, Space to jump, E to interact

## Notes:
- Frontend runs on port 5173 (Vite default)
- Backend runs on port 5000
- Make sure PostgreSQL is running if you want to use database features
- Hot reload is enabled on both frontend and backend
