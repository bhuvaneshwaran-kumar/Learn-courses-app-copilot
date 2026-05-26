import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  password: string;
  active: boolean;
  createdAt: Date;
}

const UserSchema: Schema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    active: { type: Boolean, default: false },
    // confirmationToken removed: registration is active immediately
  },
  { timestamps: { createdAt: 'createdAt' } }
);

export const User = mongoose.model<IUser>('User', UserSchema);
