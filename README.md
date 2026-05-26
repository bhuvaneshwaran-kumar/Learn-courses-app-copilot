# Learn Courses App

## Overview

Learn Courses App is a small multi-tier sample application for registering users, authenticating with JWT, listing available courses, and enrolling users in courses. The app is intended as a developer learning project and demo for a full-stack TypeScript + React + MongoDB setup.

## Application Goals

- Email-based registration and secure credential validation
- JWT-based authentication and protected API routes
- Course catalog listing and enrollment management
- Seedable development database with sample users, courses, and enrollments
- Simple, responsive UI for onboarding and enrollment

## Tech Stack

- Presentation tier
  - React 19 (Vite) + react-router-dom
  - Bootstrap for styling
- Logic tier
  - Node.js (LTS), Express, TypeScript
  - jsonwebtoken for JWT sessions
  - ts-node / ts-node-dev for development
- Data tier
  - MongoDB (mongodb-org)
  - Mongoose for schema and data access

## Key Functionality / Files

- Backend
  - Server entry: [backend/src/index.ts](backend/src/index.ts)
  - DB helper: [backend/src/db.ts](backend/src/db.ts)
  - Models: [backend/src/models/User.ts](backend/src/models/User.ts), [backend/src/models/Course.ts](backend/src/models/Course.ts), [backend/src/models/Enrollment.ts](backend/src/models/Enrollment.ts)
  - Auth routes and middleware: [backend/src/routes/auth.ts](backend/src/routes/auth.ts), [backend/src/middleware/auth.ts](backend/src/middleware/auth.ts)
  - Seed script: [backend/src/scripts/seed.ts](backend/src/scripts/seed.ts) — "Seed the learn_course_app_db database with test data"

- Frontend
  - App and routing: [frontend/src/App.jsx](frontend/src/App.jsx)
  - Auth context (persistence): [frontend/src/context/AuthContext.jsx](frontend/src/context/AuthContext.jsx)
  - API helper: [frontend/src/components/api.js](frontend/src/components/api.js)
  - Register/Login components: [frontend/src/components/RegisterForm.jsx](frontend/src/components/RegisterForm.jsx), [frontend/src/components/Login.jsx](frontend/src/components/Login.jsx)

## Running (development)

1. Install dependencies for backend and frontend:

```bash
npm install --prefix learn-course-app/backend
npm install --prefix learn-course-app/frontend
```

2. Seed the database (requires local MongoDB running on default port 27017):

```bash
npx --prefix learn-course-app/backend ts-node learn-course-app/backend/src/scripts/seed.ts
```

3. Start backend and frontend dev servers (recommended in separate terminals):

```bash
npm run dev --prefix learn-course-app/backend
npm run dev --prefix learn-course-app/frontend
```

Default ports used by this workspace:
- Backend: `8000`
- Frontend: `5173`
- MongoDB: `27017`

## Environment

- `JWT_SECRET` — optional secret for signing tokens (defaults to a dev secret when not provided)
- `MONGO_URI` — optional MongoDB connection string (defaults to `mongodb://localhost:27017/learn_course_app_db`)
- Frontend supports Codespaces via `VITE_CODESPACE_NAME` to auto-detect API base URL.

## Notes

- Confirmation flow was removed for simplicity: registration creates active users and returns a token.
- Auth state is persisted in the browser via `learn_app_token` and managed by the `AuthContext`.
- The project intentionally keeps features minimal for learning and demonstration.

## Commit message hook (Jira pattern)

This repository includes a Git `commit-msg` hook that enforces a Jira-style prefix on the first line of commit messages.

- Pattern enforced: `^EPAM-[0-9]+[[:space:]].+`
- Valid example first line: `EPAM-123 Fix login validation`

If your commit message does not match, the hook prints a descriptive error and aborts the commit. To fix a rejected commit message you can run:

```bash
git commit --amend
```

or for earlier commits use interactive rebase:

```bash
git rebase -i <base>
```

Hook location (local): `.git/hooks/commit-msg`

Note: Git hooks under `.git/hooks` are not versioned. This repo places a hook file in the `.git/hooks` path for convenience; if you clone the repo elsewhere you may need to copy and make it executable locally:

```bash
cp .github/hooks/commit-msg .git/hooks/commit-msg
chmod +x .git/hooks/commit-msg
```


If you'd like, I can add a CONTRIBUTING or troubleshooting section next (e.g., common port conflicts and how to kill processes on Windows).
