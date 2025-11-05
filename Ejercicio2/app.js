const express = require('express');
const app = express();


// Ejercicio 2

app.get('/test', (req, res) => {
  res.status(200).json({ mensaje: 'ok' });
});


module.exports = app;