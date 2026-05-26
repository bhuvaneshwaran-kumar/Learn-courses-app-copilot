/**
 * Seed the learn_course_app_db database with test data
 */
import { connectDB } from '../db';
import { User } from '../models/User';
import { Course } from '../models/Course';
import { Enrollment } from '../models/Enrollment';

async function seed() {
  await connectDB();
  console.log('Seeding database...');

  // Clear collections
  await Enrollment.deleteMany({}).exec();
  await User.deleteMany({}).exec();
  await Course.deleteMany({}).exec();

  // Create users
  const alice = new User({ email: 'alice@example.com', password: 'Password123', active: true });
  const bob = new User({ email: 'bob@example.com', password: 'Password123', active: true });
  await alice.save();
  await bob.save();

  // Create courses
  const c1 = new Course({ code: 'TS101', title: 'Intro to TypeScript', description: 'Basics of types and tooling' });
  const c2 = new Course({ code: 'EXP201', title: 'Express for APIs', description: 'Build REST APIs with Express' });
  await c1.save();
  await c2.save();

  // Additional sample courses
  const extra = [
    { code: 'JS101', title: 'JavaScript Basics', description: 'Core JS, DOM, and modern syntax' },
    { code: 'REACT101', title: 'React Fundamentals', description: 'Components, hooks, and state' },
    { code: 'NODE201', title: 'Node.js Advanced', description: 'Streams, clustering, and performance' },
    { code: 'MONGO101', title: 'MongoDB Basics', description: 'CRUD, indexing, and schemas' },
    { code: 'SEC301', title: 'Web Security Essentials', description: 'Authentication, authorization, OWASP' },
  ];
  await Course.insertMany(extra);

  // Enrollments
  const e1 = new Enrollment({ user: alice._id, course: c1._id });
  const e2 = new Enrollment({ user: bob._id, course: c2._id });
  await e1.save();
  await e2.save();

  console.log('Seed complete. Inserted users, courses, enrollments.');
  process.exit(0);
}

seed().catch(err => {
  console.error('Seed error', err);
  process.exit(1);
});
