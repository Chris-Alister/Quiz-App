import mongoose from 'mongoose';

const attemptSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  answers: [{ type: String, required: true }],
  score: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Attempt', attemptSchema);
