# Backend (Node.js + Express + MongoDB)

This backend is a demo server with MongoDB for user authentication.

## Quick start

1. **Install MongoDB** (if not already installed):
   - Download from [mongodb.com](https://www.mongodb.com/try/download/community)
   - Or use Docker: `docker run -d -p 27017:27017 --name mongodb mongo:latest`

2. **Start MongoDB** (if using local install):
   ```bash
   mongod
   ```

3. **Install dependencies**:
   ```bash
   cd server
   npm install
   ```

4. **Start the server**:
   ```bash
   npm start
   ```
   (Or `npm run dev` for auto-reload.)

5. The server runs at `http://localhost:5000`.

## Environment Variables

- `MONGO_URI`: MongoDB connection string (default: `mongodb://localhost:27017/project`)
- `PORT`: Server port (default: 5000)

## API Endpoints

### `POST /api/login`
- **Body**: `{ "email": "user@example.com", "password": "Password123" }`
- **Response**: `{ token, user }` on success (200)
- **Errors**: 400 (missing fields), 401 (invalid credentials), 500 (server error)

### `POST /api/register`
- **Body**: `{ "name": "John Doe", "email": "john@example.com", "password": "SecurePass123" }`
- **Response**: `{ token, user }` on success (201)
- **Errors**: 400 (missing fields/weak password), 409 (email exists), 500 (server error)

### `POST /api/forgot-password`
- **Body**: `{ "email": "user@example.com" }`
- **Response**: `{ message }` (200) - Always returns success for security
- **Errors**: 400 (missing email), 500 (server error)

> **Note**: This is demo code. For production:
> - Use environment variables for secrets
> - Add JWT authentication
> - Implement email verification/reset
> - Add input validation/sanitization
> - Use connection pooling and error handling
