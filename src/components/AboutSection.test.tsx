import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import AboutSection from "./AboutSection";

/**
 * Evidence markers for goldfish converge (specs/001-hero-redesign rev 2):
 * FR-07 portrait photo + availability badge relocated to the About section
 * (DEC-05). The hero no longer renders a portrait card.
 */
describe("AboutSection - portrait relocation contract", () => {
  it("FR-07: renders the portrait image and the availability badge", () => {
    const { container } = render(<AboutSection />);
    const photo = container.querySelector(".about-photo");
    expect(photo).toBeTruthy();
    expect(photo?.getAttribute("width")).toBe("900");
    expect(photo?.getAttribute("loading")).toBe("lazy");
    const badge = container.querySelector(".about-photo-wrap .status-badge");
    expect(badge?.textContent).toContain("Available for Work");
  });
});
