
require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

// ---- Database model: what a contact message looks like ----
const Contact = mongoose.model(
  'Contact',
  new mongoose.Schema(
    {
      name: { type: String, required: true, trim: true, maxlength: 100 },
      email: { type: String, required: true, trim: true, lowercase: true },
      service: { type: String, default: 'Not sure yet' },
      message: { type: String, required: true, trim: true, maxlength: 2000 },
    },
    { timestamps: true }
  )
);

// ---- API route: save a contact message ----
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, service, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Please fill in name, email and message.' });
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    await Contact.create({ name, email, service, message });
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

// ---- Serve the built React site (used after deployment) ----
const dist = path.join(__dirname, '../client/dist');
app.use(express.static(dist));
app.use((req, res) => res.sendFile(path.join(dist, 'index.html')));

const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch((err) => console.error('MongoDB connection failed:', err.message));
