import { describe, expect, it } from "vitest";

import { safeNext } from "@/lib/auth-next";

describe("safeNext", () => {
  it("allows same-origin relative paths", () => {
    expect(safeNext("/app")).toBe("/app");
    expect(safeNext("/app/search?q=camera")).toBe("/app/search?q=camera");
  });

  it("rejects open redirects and non-strings", () => {
    expect(safeNext("https://example.com")).toBeUndefined();
    expect(safeNext("//example.com")).toBeUndefined();
    expect(safeNext("/\\example.com")).toBeUndefined();
    expect(safeNext("app")).toBeUndefined();
    expect(safeNext(undefined)).toBeUndefined();
    expect(safeNext(42)).toBeUndefined();
  });
});
