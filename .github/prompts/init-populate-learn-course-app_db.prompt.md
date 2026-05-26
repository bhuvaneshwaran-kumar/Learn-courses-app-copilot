---
mode: 'agent'
model: GPT-5.5
description: 'Configure MongoDB and seed learn_course_app_db for the Learn-course-app multi-tier application'
---

Set up and populate the data tier for `learn-course-app/backend`.

Requirements:

1. Use MongoDB with Mongoose.
2. Use connection string for local MongoDB on port `27017` and database `learn_course_app_db`.
3. Create Mongoose models for users, courses, and enrollments.
4. Add a seed script at `src/scripts/seed.ts`.
5. Include this help/description text in the seed script comments or logs:
   `Seed the learn_course_app_db database with test data`.
6. Insert realistic sample data for all collections.
7. Verify data creation with API route responses.
