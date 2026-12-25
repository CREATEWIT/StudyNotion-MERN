const validatePassword = require("../utils/validatePassword");

describe("Password Validation", () => {
  test("should accept password with 8 or more characters", () => {
    expect(validatePassword("Test1234")).toBe(true);
  });

  test("should reject password shorter than 8 characters", () => {
    expect(validatePassword("Test12")).toBe(false);
  });

  test("should reject empty password", () => {
    expect(validatePassword("")).toBe(false);
  });
});