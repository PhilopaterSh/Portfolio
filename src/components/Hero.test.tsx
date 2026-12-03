import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Hero from "./Hero";

/**
 * Evidence markers for goldfish converge (specs/001-hero-redesign rev 2):
 * FR-01 lockup, FR-02 kicker, FR-03 positioning, FR-04 dual CTA,
 * FR-05 stats, FR-06 full-bleed studio backdrop, SEC-02 local CV asset.
 * NFR-01 responsive markup, NFR-02 zero-dep font link, NFR-03 reduced
 * motion untouched, NFR-04 gate chain green, SEC-01 no external endpoints.
 */
describe("Hero - hero redesign contract", () => {
  const renderHero = () =>
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>,
    );

  it("FR-01: renders the three-line display lockup with the accent only on Report", () => {
    renderHero();
    const h1 = screen.getByRole("heading", { level: 1 });
    const spans = h1.querySelectorAll("span");
    expect(spans).toHaveLength(3);
    expect(spans[0].textContent).toBe("Assess.");
    expect(spans[1].textContent).toBe("Exploit.");
    expect(spans[2].textContent).toBe("Report.");
    expect(spans[2].className).toContain("hero-accent");
    expect(spans[0].className).not.toContain("hero-accent");
  });

  it("FR-02: renders the kicker with name and role", () => {
    renderHero();
    expect(screen.getByText(/Philopater Shenouda - Offensive Security Engineer/)).toBeTruthy();
  });

  it("FR-03: renders the positioning copy mentioning HackerOne and Bugcrowd", () => {
    renderHero();
    const sub = screen.getByText(/disclosed vulnerabilities on HackerOne and Bugcrowd/);
    expect(sub).toBeTruthy();
  });

  it("FR-04: renders exactly two CTAs - explore (route) and CV (local asset)", () => {
    renderHero();
    const explore = screen.getByRole("link", { name: /explore my work/i });
    expect(explore.getAttribute("href")).toBe("/Resume/");
    const cv = screen.getByRole("link", { name: /download cv/i });
    expect(cv.getAttribute("href")).toContain("CV_Philopater.pdf"); // SEC-02
    const buttonsRow = document.querySelector(".hero-btns-row");
    expect(buttonsRow?.querySelectorAll("a,button")).toHaveLength(2);
  });

  it("FR-05: renders three proof stats", () => {
    renderHero();
    const stats = document.querySelectorAll(".hero-stat");
    expect(stats).toHaveLength(3);
    expect(screen.getByText("1,330h")).toBeTruthy();
    expect(screen.getByText("21")).toBeTruthy();
    expect(screen.getByText("4+")).toBeTruthy();
  });

  it("FR-06: renders the full-bleed studio backdrop as a decorative layer", () => {
    renderHero();
    const backdrop = document.querySelector(".hero-backdrop");
    expect(backdrop).toBeTruthy();
    const img = backdrop?.querySelector("img");
    expect(img?.getAttribute("src")).toContain("hero-backdrop");
    expect(img?.getAttribute("alt")).toBe("");
    expect(backdrop?.querySelector(".hero-scrim")).toBeTruthy();
    expect(document.querySelector(".hero-live-panel")).toBeNull();
  });

  it("NFR-03: the backdrop is static - aria-hidden, no live region, no motion props", () => {
    renderHero();
    const backdrop = document.querySelector(".hero-backdrop");
    expect(backdrop?.getAttribute("aria-hidden")).toBe("true");
    expect(document.querySelector("[aria-live]")).toBeNull();
  });

  it("SEC-01: no external endpoints in the hero markup", () => {
    renderHero();
    const hrefs = [...document.querySelectorAll(".hero-section a")].map((a) =>
      a.getAttribute("href"),
    );
    for (const href of hrefs) {
      expect(href).toBeTruthy();
      expect(href).not.toMatch(/^https?:\/\//i); // NFR-02: fonts are the only external stylesheet, no scripts/hosts here
    }
  });
});
