---
applyTo: "**"
---
# Learn course app Multi-tier Application Setup Guidelines

## Application goals

Build a Learn course app **multi-tier application** with:

- Seamless email-based registration accessible from the main screen
- Secure credential validation and password policy enforcement
- Duplicate email detection with real-time error messaging
- JWT-based authentication for secure session management
- Course catalog listing all available courses from the database
- Course enrollment functionality with enroll/unenroll options
- Enrolled courses page displaying user's active enrollments

## Command execution rules

- Never change directories in commands.
- Always reference target paths directly.

## Forwarded ports

- 8000: public (logic/API tier)
- 5173: public (presentation tier)
- 27017: private (data tier)

Do not propose any other ports to forward or make public.

## Project structure

```text
learn-course-app/
├── backend/
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    ├── src/
    └── package.json
```

## Stack requirements

### Presentation tier

- React 19 with Vite
- react-router-dom for navigation
- bootstrap for styling

### Logic tier

- Node.js (LTS)
- Express
- TypeScript

### Data tier

- MongoDB (`mongodb-org`)
- Mongoose for data access

## MongoDB service expectations

- Always use `ps aux | grep mongod` to check whether mongod is running.
- `mongodb-org` is the official MongoDB package.
- `mongosh` is the official client tool.
- Use Mongoose models from the logic tier for schema/data work instead of ad-hoc raw scripts.
