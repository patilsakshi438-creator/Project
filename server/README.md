# Backend (Node.js + Express)

This backend is a simple demo server used by the React login page.

## Quick start

1. Install dependencies:

   ```bash
   cd server
   npm install
   ```

2. Start the server:

   ```bash
   npm start
   ```

   (Or use `npm run dev` to enable auto-reload with nodemon.)

3. The server will run at `http://localhost:5000`.

## API

- `POST /api/login`
  - Body: `{ "email": "user@example.com", "password": "Password123" }`
  - Returns: `{ token, user }` on success

> Note: This backend is for demo/testing only. In production, replace with real authentication + secure token handling.
