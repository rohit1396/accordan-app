import { describe, it, expect } from "vitest";
import { validateEmail, validatePassword } from "../Login";

describe("validateEmail", () => {
  it("returns error when email is empty", () => {
    expect(validateEmail("")).toBe("Email is required");
  });

  it("returns error for invalid email format", () => {
    expect(validateEmail("notanemail")).toBe("Invalid email address");
    expect(validateEmail("missing@domain")).toBe("Invalid email address");
    expect(validateEmail("@no-local.com")).toBe("Invalid email address");
  });

  it("returns empty string for valid email", () => {
    expect(validateEmail("user@example.com")).toBe("");
    expect(validateEmail("test.user@domain.co")).toBe("");
  });
});

describe("validatePassword", () => {
  it("returns error when password is empty", () => {
    expect(validatePassword("")).toBe("Password is required");
  });

  it("returns error when password is too short", () => {
    expect(validatePassword("short")).toBe("Password must be at least 8 characters");
    expect(validatePassword("1234567")).toBe("Password must be at least 8 characters");
  });

  it("returns empty string for valid password", () => {
    expect(validatePassword("12345678")).toBe("");
    expect(validatePassword("a-long-secure-password")).toBe("");
  });
});
