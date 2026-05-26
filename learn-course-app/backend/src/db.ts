import mongoose from 'mongoose';

export async function connectDB(uri?: string) {
  const mongoUri = uri || process.env.MONGODB_URI || 'mongodb://localhost:27017/learn_course_app_db';
  await mongoose.connect(mongoUri, { dbName: 'learn_course_app_db' });
  console.log(JSON.stringify({ level: 'info', message: 'Connected to MongoDB', mongoUri }));
}

export default mongoose;
