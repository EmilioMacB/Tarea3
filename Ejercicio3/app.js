const express = require('express');
const jwt = require('jsonwebtoken');
const { authMiddleware, SECRET } = require('./authMiddleware');

const app = express();

app.get('/admin', authMiddleware, (req, res) => {
  // middleware ya poblado y req.user disponible
  res.status(200).json({ mensaje: 'ok' });
});


app.post('/token', express.json(), (req, res) => {
  const payload = req.body || { id: 1, name: 'tester' };
  const token = jwt.sign(payload, SECRET, { expiresIn: '1h' });
  res.json({ token });
});

module.exports = app;