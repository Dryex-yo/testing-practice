import { capitalize, reverseString, calculator, caesarCipher, analyzeArray } from './practice';

test('capitalize: mengkapitalisasi huruf pertama', () => {
  expect(capitalize('dery')).toBe('Dery');
});

test('reverseString: membalikkan string', () => {
  expect(reverseString('hello')).toBe('olleh');
});

test('calculator: operasi dasar', () => {
  expect(calculator.add(2, 3)).toBe(5);
  expect(calculator.subtract(10, 5)).toBe(5);
  expect(calculator.divide(10, 2)).toBe(5);
  expect(calculator.multiply(3, 4)).toBe(12);
});

test('caesarCipher: pergeseran huruf, case, dan tanda baca', () => {
  expect(caesarCipher('xyz', 3)).toBe('abc');
  expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
  expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

test('analyzeArray: mengembalikan objek statistik', () => {
  const object = analyzeArray([1, 8, 3, 4, 2, 6]);
  expect(object).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});