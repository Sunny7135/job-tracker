import { Router } from 'express';
import jwt from 'jsonwebtoken';
import Application from '../models/Application.js';

const router = Router();

// only logged-in users get past this
router.use((req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    res.status(401).json({ message: 'Please log in' });
  }
});

// accept only these fields, so nobody can change the owner
const pick = ({ company, role, status, followUpDate, notes } = {}) =>
  ({ company, role, status, followUpDate, notes });

router.get('/', async (req, res) => {
  const filter = { user: req.userId };
  if (req.query.status) filter.status = String(req.query.status);
  res.json(await Application.find(filter).sort({ createdAt: -1 }));
});

router.post('/', async (req, res) => {
  const item = await Application.create({ ...pick(req.body), user: req.userId });
  res.status(201).json(item);
});

router.put('/:id', async (req, res) => {
  const item = await Application.findOneAndUpdate(
    { _id: req.params.id, user: req.userId }, pick(req.body),
    { returnDocument: 'after', runValidators: true });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});

router.delete('/:id', async (req, res) => {
  const item = await Application.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.status(204).end();
});

export default router;