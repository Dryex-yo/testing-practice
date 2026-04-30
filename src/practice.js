export const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

export const reverseString = (str) => str.split('').reverse().join('');

export const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  divide: (a, b) => a / b,
  multiply: (a, b) => a * b,
};

export const caesarCipher = (str, shift) => {
  const shiftChar = (char, s) => {
    const code = char.charCodeAt(0);
    // Huruf Besar (65-90)
    if (code >= 65 && code <= 90) {
      return String.fromCharCode(((code - 65 + s) % 26) + 65);
    }
    // Huruf Kecil (97-122)
    if (code >= 97 && code <= 122) {
      return String.fromCharCode(((code - 97 + s) % 26) + 97);
    }
    return char;
  };
  return str.split('').map(char => shiftChar(char, shift)).join('');
};

export const analyzeArray = (arr) => ({
  average: arr.reduce((a, b) => a + b, 0) / arr.length,
  min: Math.min(...arr),
  max: Math.max(...arr),
  length: arr.length,
});