const { suma, resta, multiplica, divide } = require('./utils');

describe('utils', () => {
  describe('suma', () => {
    test('suma dos enteros positivos', () => {
      expect(suma(3, 3)).toBe(6);
    });

    test('suma con numeros negativos', () => {
      expect(suma(-2, 3)).toBe(1);
      expect(suma(-2, -3)).toBe(-5);
    });

    test('suma con decimales', () => {
      expect(suma(0.1, 0.2)).toBeCloseTo(0.3, 5);
    });

    test('suma con cero', () => {
      expect(suma(0, 7)).toBe(7);
    });
  });

  describe('resta', () => {
    test('resta dos enteros positivos', () => {
      expect(resta(10, 4)).toBe(6);
    });

    test('resta con números negativos', () => {
      expect(resta(-2, -4)).toBe(2);
      expect(resta(-2, 8)).toBe(-10);
    });

    test('resta de decimales', () => {
      expect(resta(0.3, 0.1)).toBeCloseTo(0.2, 5);
    });

    test('resta con cero', () => {
      expect(resta(5, 0)).toBe(5);
    });
  });

  describe('multiplica', () => {
    test('multiplica dos enteros positivos', () => {
      expect(multiplica(4, 5)).toBe(20);
    });

    test('multiplica con números negativos', () => {
      expect(multiplica(-4, 5)).toBe(-20);
      expect(multiplica(-4, -5)).toBe(20);
    });

    test('multiplica por cero', () => {
      expect(multiplica(123, 0)).toBe(0);
    });

    test('multiplica números decimales', () => {
      expect(multiplica(0.2, 0.1)).toBeCloseTo(0.02, 5);
    });
  });

  describe('divide', () => {
    test('divide dos enteros positivos', () => {
      expect(divide(20, 5)).toBe(4);
    });

    test('divide con números negativos', () => {
      expect(divide(-20, 5)).toBe(-4);
      expect(divide(-20, -5)).toBe(4);
    });

    test('divide números decimales', () => {
      expect(divide(0.3, 0.1)).toBeCloseTo(3, 5);
    });

    test('lanza error al dividir por cero', () => {
      expect(() => divide(10, 0)).toThrow('Division por cero');
    });
  });
});