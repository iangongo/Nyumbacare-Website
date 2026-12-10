import { describe, expect, it } from "vitest";
import { services } from "@/components/site/data";

describe("NyumbaCare pest-control information", () => {
  it("includes prevention, treatment, inspection, and no fixed-rate advertising", () => {
    const pestControl = services.find((service) => service.n === "05");

    expect(pestControl).toBeDefined();
    expect(pestControl?.body).toBe(
      "We provide both preventative and curative pest control solutions. Every property begins with an inspection, followed by a tailored quotation, supervised treatment, and a quality-checked handover.",
    );
    expect(pestControl?.body.toLowerCase()).not.toMatch(/\b(price|pricing|rate)\b/);
  });
});