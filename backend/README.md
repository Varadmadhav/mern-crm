# Unexpected CRM Backend

A complete production-ready authentication backend built using Node.js, Express, MongoDB, and Mongoose. Follows enterprise architecture (separation of concern through Routes, Controllers, Services, Models, and Validators).

## Features

- Centralized error handling
- Inbound request validation with `express-validator`
- Route rate limiting
- Security headers using `helmet`
- CORS configuration
- Gzip response compression
- Password hashing with `bcryptjs`
- JSON Web Token (JWT) session generation

## File Structure

```
backend/
src/
  config/
    db.js
    env.js
    logger.js
  controllers/
    auth.controller.js
    admin.controller.js
  services/
    auth.service.js
    admin.service.js
  models/
    Admin.js
  routes/
    auth.routes.js
    admin.routes.js
  middlewares/
    auth.middleware.js
    error.middleware.js
    asyncHandler.js
    validate.middleware.js
    rateLimiter.js
  validators/
    auth.validator.js
  utils/
    ApiError.js
    ApiResponse.js
    generateToken.js
    password.js
  seed/
    seedAdmin.js
  app.js
  server.js
package.json
.env
.env.example
```

## Running the Application

### 1. Installation

Install backend dependencies:

```bash
npm install
```

### 2. Configure Environment

Create `.env` based on `.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_crm
JWT_SECRET=supersecretjwtkey12345!
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Run Database Seeding

Run the seed script to create the initial admin user (`admin@gmail.com` / `Admin@123`):

```bash
npm run seed
```

### 4. Run Dev Server

Start development mode with auto-reload:

```bash
npm run dev
```
