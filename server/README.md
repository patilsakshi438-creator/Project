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

## API Endpoints

### `POST /api/login`
- **Body**: `{ "email": "user@example.com", "password": "Password123" }`
- **Response**: `{ token, user }` on success (200)
- **Errors**: 400 (missing fields), 401 (invalid credentials)

### `POST /api/register`
- **Body**: `{ "name": "John Doe", "email": "john@example.com", "password": "SecurePass123" }`
- **Response**: `{ token, user }` on success (201)
- **Errors**: 400 (missing fields or weak password), 409 (email already exists)

### `POST /api/forgot-password`
- **Body**: `{ "email": "user@example.com" }`
- **Response**: `{ message }` (200) - Always returns success for security
- **Errors**: 400 (missing email)

> **Note**: This backend is for demo/testing only. In production:
> - Use a real database (e.g., MongoDB, PostgreSQL)
> - Hash passwords with bcrypt
> - Issue proper JWT tokens
> - Add email verification and password reset flows
> - Implement rate limiting and security measures
