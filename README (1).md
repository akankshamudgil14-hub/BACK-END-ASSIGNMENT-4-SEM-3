# Lab 4: Secure Connect and Communication Platform

A Node.js, Express, MongoDB, and Socket.IO backend implementing JWT authentication, bcrypt password hashing, role-based access control (RBAC), protected Notes CRUD API, and real-time room chat.

## Project Structure

```text
├── .env.example
├── .gitignore
├── package.json
├── server.js
├── config/
│   └── db.js
├── models/
│   ├── User.js
│   └── Note.js
├── middleware/
│   └── authMiddleware.js
└── routes/
    ├── authRoutes.js
    └── noteRoutes.js
```

## Setup & Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/secure_connect_db
   JWT_SECRET=super_secret_jwt_key_2026
   ```
3. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

- `POST /api/auth/signup` — Register a new user
- `POST /api/auth/login` — Login and receive JWT token & cookie
- `GET /api/auth/admin` — Admin-only RBAC protected route
- `GET /api/notes` — Get all notes for authenticated user
- `POST /api/notes` — Create a new note
- `PUT /api/notes/:id` — Update a note
- `DELETE /api/notes/:id` — Delete a note
