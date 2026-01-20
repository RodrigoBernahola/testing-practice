//Tests for capitalize function

function capitalize(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

test("Should return a string", () => {
  let string = "string of words";
  expect(typeof capitalize(string)).toBe("string");
});

test("Capitalize function test", () => {
  let string = "string of words";
  expect(capitalize(string)).toBe("String of words");
});

//Tests for reverseString function

function reverseString(string) {
  let result = "";
  let length = string.length;
  if (length > 0) {
    for (let i = length - 1; i >= 0; i--) {
      result += string[i];
    }
  }

  return result;
}

test("Should return empty string", () => {
  expect(reverseString("")).toBe("");
});

test("Should return a string type", () => {
  let string = "String of words";
  expect(typeof reverseString(string)).toBe("string");
});

test("Should return 'String' reversed", () => {
  let string = "String";
  expect(reverseString(string)).toBe("gnirtS");
});

test("Should return 'String of words' reversed", () => {
  let string = "String of words";
  expect(reverseString(string)).toBe("sdrow fo gnirtS");
});

//Tests for calculator object

class Calculator {
  add(numberOne, numberTwo) {
    return numberOne + numberTwo;
  }

  substract(numberOne, numberTwo) {
    return numberOne - numberTwo;
  }

  divide(numberOne, numberTwo) {
    if (numberTwo === 0) {
      throw new Error("You can't divide by 0");
    }

    return numberOne / numberTwo;
  }

  multiply(numberOne, numberTwo) {
    return numberOne * numberTwo;
  }
}

test("Must be a calculator object", () => {
  let calculatorObject = new Calculator();
  expect(typeof calculatorObject).toBe("object");
});

test("Calculator object should add two numbers", () => {
  let calculatorObject = new Calculator();
  expect(calculatorObject.add(10, 10)).toBe(20);
});

test("Calculator object should substract two numbers", () => {
  let calculatorObject = new Calculator();
  expect(calculatorObject.substract(10, 10)).toBe(0);
});

test("Calculator object should substract two numbers (negative)", () => {
  let calculatorObject = new Calculator();
  expect(calculatorObject.substract(-10, -10)).toBe(0);
});

test("Calculator object should not divide by zero", () => {
  let calculatorObject = new Calculator();
  expect(() => {
    calculatorObject.divide(10, 0);
  }).toThrow("You can't divide by 0");
});

test("Calculator object should divide two numbers", () => {
  let calculatorObject = new Calculator();
  expect(calculatorObject.divide(10, 10)).toBe(1);
});

test("Calculator object should multiply two numbers", () => {
  let calculatorObject = new Calculator();
  expect(calculatorObject.multiply(10, 10)).toBe(100);
});

//Tests for analyzeArray function

function _getAverage(array) {
  let sum = array.reduce((accum, current) => current + accum, 0);
  return sum / array.length;
}

function analyzeArray(array) {
  let result = {};
  result.average = _getAverage(array);
  result.min = Math.min(...array);
  result.max = Math.max(...array);
  result.length = array.length;
  return result;
}

test("Should return an object", () => {
  expect(typeof analyzeArray([1, 8, 3, 4, 2, 6])).toBe("object");
});

test("Should return an object with information from the array", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({ average: 4, min: 1, max: 8, length: 6 });
});

function isLetter(char) {
  return /[a-zA-Z]/.test(char);
}

function isUpperCase(char) {
  return char === char.toUpperCase();
}

function getBaseCharCode(char) {
  return isUpperCase(char) ? "A".charCodeAt(0) : "a".charCodeAt(0);
}

function shiftLetter(char, shift) {
  const baseCode = getBaseCharCode(char);
  const charCode = char.charCodeAt(0);
  const position = charCode - baseCode;

  const newPosition = (position + shift) % 26;
  const newCharCode = baseCode + newPosition;

  return String.fromCharCode(newCharCode);
}

function caesarCipher(string, shiftFactor = 3) {
  let result = "";
  const normalizedShift = ((shiftFactor % 26) + 26) % 26;
  for (const char of string) {
    if (isLetter(char)) {
      result += shiftLetter(char, normalizedShift);
    } else {
      result += char;
    }
  }
  return result;
}

test("Should return a string type", () => {
  expect(typeof caesarCipher("")).toBe("string");
});

test("Should return abc", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("Should return string ciphered", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
