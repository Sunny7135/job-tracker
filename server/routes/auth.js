import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = Router();
const sign = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (!name || !email || typeof password !== 'string' || password.length < 6)
    return res.status(400).json({ message: 'Name, email and a 6+ character password are required' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email)))
    return res.status(400).json({ message: 'Enter a valid email' });
  if (await User.findOne({ email: String(email).toLowerCase() }))
    return res.status(409).json({ message: 'Email already registered' });

  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json({ token: sign(user) });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body ?? {};
  const user = await User.findOne({ email: String(email).toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    return res.status(401).json({ message: 'Wrong email or password' });
  res.json({ token: sign(user) });
});

export default router;