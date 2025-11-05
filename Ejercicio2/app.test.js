
const request = require('supertest');
const app = require('./app'); 



  
  describe('Aqui las pruebas del endpoint /test del ejercicio 2', () => {

    it('debería responder con status 200 y el mensaje "ok"', async () => {
      const response = await request(app).get('/test')

      expect(response.statusCode).toBe(200);

      expect(response.body).toEqual({ mensaje: 'ok' });
    });

  });
