import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import authRoutes from './routes/auth';
import courseRoutes from './routes/courses';
import { logEvent } from './utils/logger';

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api', courseRoutes);

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  logEvent('error', { message: err?.message || err });
  res.status(500).json({ error: 'internal_error', message: err?.message || 'Internal server error' });
});

export default app;
