const express = require('express');
const db = require('../db');
const verifyToken = require('../middleware/auth');
const Contact = require('../model/ContactSchema');

const router = express.Router();

// Public route
router.post('/conts', async (req, res) => {
  const { name, email, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }
  
  try {
    const contact = new Contact({ name, email, message });
    await contact.save();
    res.json({ success: true, message: "Message received successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Server contact error" });
  }
});

// Protected (admin only)

router.get("/contacts", async (req, res) => {
  try {
    const contacts = await Contact.find({});
    res.json(contacts);
  } catch (err) {
    console.error("Error fetching contacts:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
