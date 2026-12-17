import { clamp } from "./clamp";

describe("clamp", () => {
  it("returns the value inside the range", () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it("limits the value by the lower bound", () => {
    expect(clamp(-1, 0, 10)).toBe(0);
  });

  it("limits the value by the upper bound", () => {
    expect(clamp(11, 0, 10)).toBe(10);
  });
});
