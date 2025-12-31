import express from 'express';
import Item from '../models/item.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// public: get all items
router.get('/', async (req, res) => {
  const items = await Item.find().sort({ createdAt: -1 });
  res.json(items);
});

// public: get single item (used by frontend edit fetch)
router.get('/:id', auth, async (req, res) => {
  const it = await Item.findById(req.params.id);
  if(!it) return res.status(404).json({ error: 'Not found' });
  res.json(it);
});

// protected: create
router.post('/', auth, async (req, res) => {
  const { title, description, imageUrl } = req.body;
  if(!title) return res.status(400).json({ error: 'Title required' });
  const it = await Item.create({ title, description, imageUrl });
  res.json(it);
});

// protected: update
router.put('/:id', auth, async (req, res) => {
  const { title, description, imageUrl } = req.body;
  const it = await Item.findByIdAndUpdate(req.params.id, { title, description, imageUrl }, { new: true });
  if(!it) return res.status(404).json({ error: 'Not found' });
  res.json(it);
});

// protected: delete
router.delete('/:id', auth, async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

export default router;
