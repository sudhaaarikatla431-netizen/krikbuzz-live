# Krikbuzz Live – Architecture

## 1. Project Overview
Krikbuzz Live is a live cricket match centre that provides live scores, ball-by-ball updates, over predictions, a leaderboard, fan chat, and match information.

## 2. Technology Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js
- Server: Node.js HTTP server
- Testing: Node.js test runner
- Deployment: Render
- Storage: Application data managed by the backend

## 3. System Architecture
1. Users access the application through a web browser.
2. The frontend communicates with the backend through REST API endpoints.
3. The backend provides match information, ball updates, predictions, leaderboard, and chat.
4. A ball simulator generates demo match deliveries.
5. The WebSocket connection provides live match updates.

## 4. Main Data Entities
- User: user details and role
- Match: teams, status, and score
- Ball: sequence number, innings, over, batter, runs, and wicket
- Prediction: user, over, and predicted run bucket
- Chat: user message and timestamp

## 5. API Endpoints
- GET /api/health
- POST /api/auth/signup
- POST /api/auth/login
- GET /api/matches
- GET /api/matches/:id/balls
- GET /ws
- POST /api/matches/:id/predictions
- GET /api/matches/:id/leaderboard
- POST /api/matches/:id/chat
- POST /api/matches/:id/ask
- POST /api/matches/:id/simulate

## 6. Design Trade-offs
The project uses a lightweight Node.js backend for simple deployment and a demo match simulator for continuous updates. The current implementation can be extended with persistent database storage and Redis for larger-scale usage.

## 7. Future Improvements
- Persistent database integration
- Improved AI-powered commentary and match answers
- Better moderation and security
- Scaling WebSocket connections for more users
