import { describe, expect, it } from "vitest";
import { shouldPlayOpeningIntro } from "@/components/site/opening-intro-logic";

describe("NyumbaCare opening intro", () => {
  it("plays on a first visit when reduced motion is off", () => {
    expect(shouldPlayOpeningIntro(false, false)).toBe(true);
  });

  it("does not play again after it has appeared in this session", () => {
    expect(shouldPlayOpeningIntro(true, false)).toBe(false);
  });

  it("is bypassed when reduced motion is preferred", () => {
    expect(shouldPlayOpeningIntro(false, true)).toBe(false);
  });
});