import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

// Get all posts
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM posts ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
});

// Create a new post
router.post('/', async (req, res) => {
  try {
    const { content, scheduled_at } = req.body;
    const [result] = await pool.query(
      'INSERT INTO posts (content, scheduled_at) VALUES (?, ?)',
      [content, scheduled_at]
    );
    res.json({ id: result.insertId, content, scheduled_at });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create post' });
  }
});

export default router;  // ✅ default export
