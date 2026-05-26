---
mode: 'agent'
model: GPT-5.5
description: 'Create the Node.js onboarding service for the Learn-course-app user registration module'
---

Create the logic tier in `learn-course-app/backend` for the Learn-course-app user onboarding module.

Requirements:

1. Do not change directories; issue path-qualified commands for all file operations.
2. Initialize a TypeScript Node.js API using Express.
3. Configure npm scripts for `build`, `dev`, and `start`.
4. Expose REST endpoints that support the registration flow:
   - `POST /api/auth/register` — accept email, password, and confirmation; enforce format, uniqueness check (stubbed data source is fine), and password policy validation.
   - `POST /api/auth/confirm` — capture confirmation tokens and mark the account as active (mockable implementation allowed).
   - `GET /api/auth/status/:email` — return registration status for auditing/analytics.
5. Add `GET /api/courses` to retrieve a sample list of available courses from a stubbed in-memory data source; require a valid JWT to access.
6. Add `GET /api/enrolled-courses` to retrieve a sample list of enrolled courses for a user from a stubbed in-memory data source; require a valid JWT to access.
7. Add `POST /api/enroll` to enroll a user in a course from a stubbed in-memory data source; require a valid JWT to access.
8. Keep the server listening on port `8000`.
9. Provide Codespaces-aware base URL support using the `CODESPACE_NAME` environment variable.
10. Include structured logging stubs for registration events to support analytics and auditing requirements.
11. Surface clear validation errors (e.g., invalid email, password mismatch, duplicate email) in JSON responses.