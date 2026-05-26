import express from 'express';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { logEvent } from '../utils/logger';
import { Course } from '../models/Course';
import { Enrollment } from '../models/Enrollment';
import { User } from '../models/User';

const router = express.Router();

router.get('/courses', requireAuth, async (req, res) => {
  const list = await Course.find({}).exec();
  return res.json(list);
});

router.get('/enrolled-courses', requireAuth, async (req: AuthRequest, res) => {
  const email = req.auth?.email as string;
  const user = await User.findOne({ email }).exec();
  if (!user) return res.status(404).json({ error: 'user_not_found' });
  const enrolls = await Enrollment.find({ user: user._id }).populate('course').exec();
  const courses = enrolls.map(e => (e.course as any));
  return res.json(courses);
});

router.post('/enroll', requireAuth, async (req: AuthRequest, res) => {
  const { courseCode } = req.body as { courseCode?: string };
  if (!courseCode) return res.status(400).json({ error: 'missing_courseCode', message: 'courseCode is required' });
  const course = await Course.findOne({ code: courseCode }).exec();
  if (!course) return res.status(404).json({ error: 'course_not_found', message: 'Course not found' });
  const email = req.auth?.email as string;
  const user = await User.findOne({ email }).exec();
  if (!user) return res.status(404).json({ error: 'user_not_found' });
  const exists = await Enrollment.findOne({ user: user._id, course: course._id }).exec();
  if (exists) return res.status(409).json({ error: 'already_enrolled', message: 'User already enrolled' });
  const enrollment = new Enrollment({ user: user._id, course: course._id });
  await enrollment.save();
  logEvent('enrollment', { email, courseCode });
  return res.status(201).json({ message: 'enrolled', courseCode });
});

export default router;
