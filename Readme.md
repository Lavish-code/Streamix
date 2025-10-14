### Streamix — YouTube-style Video Streaming Backend

Streamix is a production-ready backend for a YouTube-style video platform, focused on user auth, media uploads, and secure API design. This repository contains only the backend (no UI). It is built with Express, MongoDB (Mongoose), Cloudinary for media storage, and JWT-based authentication.

- **Repo**: [Lavish-code/Streamix____YouTube-style-video-streaming-platform-](https://github.com/Lavish-code/Streamix____YouTube-style-video-streaming-platform-/)
- **Author**: Lavish Yadav
- **License**: MIT

---

### Features
- **User authentication**: Register, login, logout, refresh tokens
- **JWT security**: Access and refresh tokens with cookie support
- **Profile management**: Update account info, avatar upload, cover image upload
- **Cloud storage**: Upload images/videos to Cloudinary
- **Scalable data models**: Users, Videos, Subscriptions
- **Pagination-ready videos**: Aggregate paginate plugin installed
- **CORS-configurable**: Allows controlled cross-origin access

---

### Tech Stack
- **Runtime/Framework**: Node.js, Express
- **Database/ODM**: MongoDB, Mongoose
- **Auth**: JSON Web Tokens (JWT), httpOnly cookies
- **Uploads**: Multer (disk), Cloudinary SDK
- **Utilities**: dotenv, cookie-parser, cors

---

### Project Structure
```
src/
  app.js                # Express app config and routes mounting
  server.js             # Server bootstrap + DB connect
  constants.js          # App-wide constants (e.g. DB_NAME)
  db/index.js           # MongoDB connection
  routes/user.router.js # User-related API routes
  controllers/
    user.controller.js  # User flows: auth, profile, tokens
  middlewares/
    auth.middleware.js  # JWT verification
    multer.js           # Multer disk storage config
  models/
    user.model.js       # User schema + JWT methods
    video.model.js      # Video schema (title, file, duration, etc.)
    susbscriptions.model.js # Subscriber/Channel relation
  utils/
    cloudinary.js       # Upload + delete helpers
    asyncHandler.js     # Async error wrapper
    ApiError.js         # Standardized errors
    ApiResponse.js      # Standardized success responses
public/
  temp/                 # Multer temp storage
```

---

### Getting Started

1) Prerequisites
- Node.js 18+ recommended
- MongoDB instance/cluster
- Cloudinary account (for media storage)

2) Clone and install
```bash
git clone https://github.com/Lavish-code/Streamix____YouTube-style-video-streaming-platform-.git
cd Streamix____YouTube-style-video-streaming-platform-
npm install
```

3) Create `.env`
```bash
cp .env.example .env   # if an example exists; otherwise create manually
```

Required variables:
```
# App
PORT=8000
CORS_ORIGIN=http://localhost:3000

# Database
MONGODB_URL=mongodb://localhost:27017

# JWT
ACCESS_TOKEN_SECRET=your_access_secret
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRY=7d

# Cloudinary
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Note: The database name is defined in `src/constants.js` as `backendRevisionDB` and is appended to `MONGODB_URL` at runtime.

4) Run the server (dev)
```bash
npm run dev
```
Server starts on `http://localhost:8000` by default.

---

### API Reference
Base URL: `/api/v1`

All user routes are under `/api/v1/users`.

- POST `/register`
  - Multipart form-data with fields:
    - `avatar` (file, required)
    - `coverImage` (file, optional)
    - `fullName`, `username`, `email`, `password` (all required strings)
  - Creates a user, uploads avatar/cover to Cloudinary.

- POST `/login`
  - JSON body: `{ "email"?: string, "username"?: string, "password": string }`
  - Returns user info and sets `accessToken` and `refreshToken` as httpOnly cookies.

- POST `/logout` (auth required)
  - Clears cookies and invalidates refresh token in DB.

- POST `/refresh-token`
  - Reads `refreshToken` from cookie or body; returns new access token (and refresh token).

- POST `/reset-password` (auth required)
  - JSON: `{ "oldPassword": string, "newPassword": string }`
  - Changes the current user's password.

- GET `/current-user` (auth required)
  - Returns the authenticated user profile.

- PATCH `/update-account` (auth required)
  - JSON: `{ "fullName"?: string, "email"?: string }`
  - Updates user profile fields.

- PATCH `/update-avatar` (auth required)
  - Multipart form-data: `avatar` (file, required)
  - Uploads new avatar to Cloudinary and removes previous one (best effort).

- PATCH `/update-coverImage` (auth required)
  - Multipart form-data: `coverImage` (file, required)
  - Uploads new cover image to Cloudinary and removes previous one (best effort).
  - Alias also available: `/update-cover-image` if you prefer kebab-case.

Auth notes:
- Send `Authorization: Bearer <accessToken>` header or rely on httpOnly cookies set by the server.
- Cookies are set with `httpOnly` and `secure=true`. For local development over HTTP, you may need to adapt cookie usage in your HTTP client.

---

### Environment and Configuration
- `CORS_ORIGIN` must include the frontend origin to allow credentialed requests.
- `MONGODB_URL` should exclude the DB name; the code appends `/${DB_NAME}` internally.
- JWT expiries support values like `15m`, `1h`, `7d`.

---

### Scripts
```json
{
  "dev": "nodemon src/server.js"
}
```

Use `npm run dev` for development with auto-restart.

---

### Models Overview
- `User`: username, email, fullName, avatar, coverImage, password (hashed), refreshToken; methods: `isPasswordCorrect`, `generateAccessToken`, `generateRefreshToken`.
- `Video`: videoFile, thumbnail, title, description, duration, views, published, owner; uses aggregate paginate plugin.
- `Subscription`: links `subscriber` and `channel` (both `User`).

Potential next endpoints (not yet implemented in this repo snapshot): video upload/streaming, like/comment, subscriptions feed, search, etc.

---

### Testing the API
- Use Postman/Insomnia. Ensure cookies are preserved across requests.
- For file uploads, set Body type to form-data and attach files for `avatar`/`coverImage`.

---

### Deployment Notes
- Set all env variables in your hosting environment.
- Ensure `CORS_ORIGIN` matches your frontend domain(s).
- Configure Cloudinary credentials and secure your JWT secrets.

---

### License
MIT © Lavish Yadav


