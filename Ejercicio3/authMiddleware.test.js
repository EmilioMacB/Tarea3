const jwt = require('jsonwebtoken');
const { authMiddleware, SECRET } = require('./authMiddleware');

describe('Ejercicio 3 - authMiddleware', () => {
  const makeRes = () => {
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
  };

  test('responde 401 si no hay token', () => {
    const req = { headers: {} };
    const res = makeRes();
    const next = jest.fn();

    authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ mensaje: 'unauthorized' });
    expect(next).not.toHaveBeenCalled();
  });

  test('responde 401 si token inválido', () => {
    const req = { headers: { authorization: 'Bearer invalido' } };
    const res = makeRes();
    const next = jest.fn();

    authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ mensaje: 'unauthorized' });
    expect(next).not.toHaveBeenCalled();
  });

  test('llama next y agrega req.user si token válido', () => {
    const payload = { id: 123, role: 'admin' };
    const token = jwt.sign(payload, SECRET, { expiresIn: '1h' });

    const req = { headers: { authorization: `Bearer ${token}` } };
    const res = makeRes();
    const next = jest.fn();

    authMiddleware(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(req.user).toMatchObject(payload);
  });
});