import express from 'express';
import jwt from 'jsonwebtoken';
import { logEvent } from '../utils/logger';
import { User } from '../models/User';

const router = express.Router();
const SECRET = process.env.JWT_SECRET || 'dev-secret';

function validatePassword(pw: string) {
  if (pw.length < 8) return 'Password must be at least 8 characters';
  if (!/[a-zA-Z]/.test(pw) || !/[0-9]/.test(pw)) return 'Password must contain letters and numbers';
  return null;
}

router.post('/register', async (req, res) => {
  const { email, password, confirmation } = req.body as { email?: string; password?: string; confirmation?: string };
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return res.status(400).json({ error: 'invalid_email', message: 'Invalid or missing email' });
  }
  if (!password) return res.status(400).json({ error: 'missing_password', message: 'Password is required' });
  if (password !== confirmation) return res.status(400).json({ error: 'password_mismatch', message: 'Passwords do not match' });
  const pwErr = validatePassword(password);
  if (pwErr) return res.status(400).json({ error: 'weak_password', message: pwErr });

  const existing = await User.findOne({ email: email.toLowerCase() }).exec();
  if (existing) return res.status(409).json({ error: 'duplicate_email', message: 'Email already registered' });

  // Create user and mark active immediately (no confirmation flow)
  const user = new User({ email: email.toLowerCase(), password, active: true });
  await user.save();

  logEvent('registration_attempt', { email, active: true });

  const token = jwt.sign({ email: user.email }, SECRET, { expiresIn: '1h' });

  return res.status(201).json({ message: 'registered', email: user.email, token });
});


router.post('/login', async (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };
  if (!email || !password) return res.status(400).json({ error: 'missing_params', message: 'email and password required' });
  const user = await User.findOne({ email: email.toLowerCase() }).exec();
  if (!user) return res.status(404).json({ error: 'not_found', message: 'User not found' });
  if (!user.active) return res.status(403).json({ error: 'not_active', message: 'Account not active' });
  if (user.password !== password) return res.status(401).json({ error: 'invalid_credentials', message: 'Invalid credentials' });
  const token = jwt.sign({ email: user.email }, SECRET, { expiresIn: '1h' });
  logEvent('login', { email: user.email });
  return res.json({ message: 'ok', token });
});

router.get('/status/:email', async (req, res) => {
  const email = req.params.email;
  const user = await User.findOne({ email: email.toLowerCase() }).exec();
  if (!user) return res.status(404).json({ error: 'not_found', message: 'User not found' });
  return res.json({ email: user.email, active: user.active });
});

export default router;
