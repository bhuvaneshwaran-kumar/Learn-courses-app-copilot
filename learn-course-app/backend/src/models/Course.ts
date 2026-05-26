import mongoose, { Schema, Document } from 'mongoose';

export interface ICourse extends Document {
  code: string;
  title: string;
  description?: string;
}

const CourseSchema: Schema = new Schema<ICourse>({
  code: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String },
});

export const Course = mongoose.model<ICourse>('Course', CourseSchema);
