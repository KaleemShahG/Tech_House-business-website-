const express = require('express');
const Dashboard = require('../model/DashboardSchema');

const router = express.Router();

// Create new dashboard entry
router.post('/dashboard', async (req, res) => {
  const { title, description } = req.body;
  if (!title || !description) {
    return res.status(400).json({ error: "Title and description are required" });
  }
  try {
    const dashboard = new Dashboard({ title, description });
    await dashboard.save();
    res.status(201).json({ success: true, dashboard });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get all dashboard entries
router.get('/dashboard', async (req, res) => {
  try {
    const dashboards = await Dashboard.find().sort({ createdAt: -1 });
    res.json(dashboards);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;