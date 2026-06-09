# Fekracorp Coding Test — Solutions

This repo contains completed solutions for the coding challenges.

## Projects

### `react-task-manager/` — Frontend (web)
React + Redux Toolkit task manager. Add/edit/delete/toggle tasks, filter by priority, persist in localStorage.

### `react-native-user-list/` — Frontend (mobile)
Expo + Redux Toolkit user directory. Fetches from JSONPlaceholder, caches offline with AsyncStorage, FlatList with search and "Load More" pagination, reusable `UserCard`.

### `backend/` — Backend
Node.js + Express + JWT + MongoDB product inventory API with express-validator and admin authorization. Includes `QUERIES.md` for the database optimization challenge.

Each folder has its own `README.md` with setup and run instructions.

## Quick start
```bash
# Web
cd react-task-manager && npm install && npm start

# Mobile
cd react-native-user-list && npm install && npm start

# Backend (needs MongoDB)
cd backend && npm install && cp .env.example .env && npm run seed && npm run dev
```
