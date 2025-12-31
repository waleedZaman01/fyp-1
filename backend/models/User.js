import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // hashed
  role: { type: String, enum: ['admin','staff'], default: 'admin' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', UserSchema);
