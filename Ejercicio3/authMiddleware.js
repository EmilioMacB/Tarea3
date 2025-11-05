const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || 'test-secret';

function authMiddleware(req, res, next) {
  const header = req.headers?.authorization || (req.header && req.header('Authorization')); // validar el header Authorization

  if (!header) {
    return res.status(401).json({ mensaje: 'unauthorized' });
  }

  // ambos formatos bearer o directamente token
  const parts = header.split(' ');
  const token = parts.length === 2 && /^Bearer$/i.test(parts[0]) ? parts[1] : header;

  try { // agregar el usuario al request (req.user) 
    const payload = jwt.verify(token, SECRET);
    req.user = payload; 
    return next();
  } catch (err) {
    return res.status(401).json({ mensaje: 'unauthorized' }); 
  }
}

module.exports = {
  authMiddleware,
  SECRET,
};