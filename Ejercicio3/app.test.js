const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('./app');
const { SECRET } = require('./authMiddleware');

describe('Ejercicio 3 - Endpoint /admin con authMiddleware', () => {
  it('responde 401 si no existe el token', async () => {
    const res = await request(app).get('/admin');
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ mensaje: 'unauthorized' });
  });

  it('responde 401 si el token es inválido', async () => {
    const res = await request(app)
      .get('/admin')
      .set('Authorization', 'Bearer token_invalido');
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ mensaje: 'unauthorized' });
  });

  it('responde 200 y { mensaje: "ok" } con token válido', async () => {
    const payload = { id: 1, role: 'admin' };
    const token = jwt.sign(payload, SECRET, { expiresIn: '1h' });

    const res = await request(app)
      .get('/admin')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ mensaje: 'ok' });
  });
});