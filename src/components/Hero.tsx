import { Link } from "react-router-dom";
import { m } from "framer-motion";
import { resumeLastUpdated } from "../data/portfolioData";

/**
 * Above-the-fold hero, revision 2 of the MobileHackingLab-inspired anatomy
 * (design: specs/001-hero-redesign rev 2). Markers map to the traceability
 * keys: FR-01 lockup, FR-02 kicker, FR-03 positioning copy, FR-04 dual CTA,
 * FR-05 floating proof stats, FR-06 full-bleed Argus Studio backdrop
 * (DEC-03). SEC-02: the CV download is the local generated asset.
 */
const Hero = () => {
  return (
    <header className="hero-section">
      {/* FR-06: full-bleed Argus Studio run-session backdrop (DEC-03) - decorative and static (NFR-03) */}
      <div className="hero-backdrop" aria-hidden="true">
        <img
          src={`${import.meta.env.BASE_URL}hero-backdrop.jpg`}
          alt=""
          width="1800"
          height="860"
          fetchPriority="high"
        />
        <span className="hero-scrim" />
      </div>
      <div className="hero-content">
        <m.div
          className="hero-text"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* FR-02: kicker micro-line with glowing dot */}
          <p className="hero-kicker">
            <span className="hero-kicker-dot" aria-hidden="true" />
            Philopater Shenouda - Offensive Security Engineer
          </p>
          {/* FR-01: three-line display lockup, accent on the last line only */}
          <h1 className="hero-lockup">
            <span>Assess.</span>
            <span>Exploit.</span>
            <span className="hero-accent">Report.</span>
          </h1>
          {/* FR-03: positioning sub-paragraph */}
          <p className="hero-description">
            Information Technology graduate and{" "}
            <strong>Junior Penetration Tester (PhilopaterSh)</strong> specializing in offensive
            security, web & network vulnerability assessment, and security automation - with
            disclosed vulnerabilities on HackerOne and Bugcrowd and 21 security tools shipped in Go
            and Python.
          </p>
          {/* FR-04: dual CTA row - filled primary + ghost CV download (SEC-02 local asset) */}
          <div className="hero-btns-row">
            <Link to="/Resume/" className="main-cta">
              Explore my work &darr;
            </Link>
            <a
              href={`${import.meta.env.BASE_URL}CV_Philopater.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-cta cv-btn"
            >
              Download CV
            </a>
          </div>
          <p className="cv-updated-note">CV updated: {resumeLastUpdated}</p>
        </m.div>
        {/* FR-05: proof stats - floating bottom-right on desktop, stacked on mobile - provenance: 1,330h = Digilians diploma; 21 = registered Argus tools; 4+ = HCIA-Datacom, NSE 4, eJPT, ECIH */}
        <m.div
          className="hero-stats"
          aria-label="Proof numbers"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          <div className="hero-stat">
            <span className="hero-stat-num">1,330h</span>
            <span className="hero-stat-lbl">Structured training</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-num">21</span>
            <span className="hero-stat-lbl">Tools shipped</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-num">4+</span>
            <span className="hero-stat-lbl">Certs verified</span>
          </div>
        </m.div>
      </div>
    </header>
  );
};

export default Hero;
