const express = require('express');
const db = require('../db');
const verifyToken = require('../middleware/auth');

const router = express.Router();

// GET /api/projects
router.get('/', (req, res) => {
  const rows = db.prepare('SELECT * FROM projects ORDER BY id DESC').all();
  res.json(rows);
});

// GET single
router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  res.json(row);
});

// POST (admin)
router.post('/', verifyToken, (req, res) => {
  const { title, description, image, link } = req.body;
  const info = db.prepare('INSERT INTO projects (title, description, image, link) VALUES (?, ?, ?, ?)').run(title, description, image || '', link || '');
  res.json({ id: info.lastInsertRowid });
});

// PUT (admin)
router.put('/:id', verifyToken, (req, res) => {
  const { title, description, image, link } = req.body;
  db.prepare('UPDATE projects SET title=?, description=?, image=?, link=? WHERE id=?').run(title, description, image || '', link || '', req.params.id);
  res.json({ success: true });
});

// DELETE (admin)
router.delete('/:id', verifyToken, (req, res) => {
  db.prepare('DELETE FROM projects WHERE id=?').run(req.params.id);
  res.json({ success: true });
});

module.exports = router;
