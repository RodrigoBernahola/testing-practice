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

// Tests for reverseString function

function reverseString(string) {
  return string;
}

test("Should return a string type", () => {
  let string = "String of words";
  expect(typeof reverseString(string)).toBe("string");
});
