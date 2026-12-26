import authRoutes from './routes/auth.js';
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);

try {
  await mongoose.connect(process.env.MONGO_URI);
  app.listen(process.env.PORT, () => console.log('Server running'));
} catch (err) {
  console.error('Database connection failed:', err.message);
}