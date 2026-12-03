import { Link } from "react-router-dom";
import { m } from "framer-motion";
import { profileImg } from "../assets";
import { resumeLastUpdated } from "../data/portfolioData";

/**
 * Above-the-fold hero with the MobileHackingLab-inspired anatomy
 * (design: specs/001-hero-redesign). Markers map to the traceability keys:
 * FR-01 lockup, FR-02 kicker, FR-03 positioning copy, FR-04 dual CTA,
 * FR-05 proof stats, FR-06 CSS-only live-session panel. SEC-02: the CV
 * download is the local generated asset.
 */
const Hero = () => {
  return (
    <header className="hero-section">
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
          {/* FR-05: proof stats - provenance: 1,330h = Digilians diploma; 21 = registered Argus tools; 4+ = HCIA-Datacom, NSE 4, eJPT, ECIH */}
          <div className="hero-stats" aria-label="Proof numbers">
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
          </div>
          <p className="cv-updated-note">CV updated: {resumeLastUpdated}</p>
        </m.div>
        <m.div
          className="hero-image-wrapper-container"
          initial={{ scale: 0.92 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="hero-image-wrapper">
            <img
              src={profileImg}
              alt="Philopater Shenouda (PhilopaterSh) - Junior Penetration Tester"
              className="hero-image"
              width="900"
              height="1260"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <div className="status-badge">Available for Work</div>
          {/* FR-06: CSS-only live-session panel echoing the Argus Studio UI (DEC-03) */}
          <div className="hero-live-panel" aria-hidden="true">
            <div className="hero-panel-bar">
              <i />
              <i />
              <i />
              engagement - live session
            </div>
            <div className="hero-panel-body">
              <p>
                <b>REACT</b> target responds 80/443 - Apache/2.4.49
              </p>
              <p>
                <b>TOOL</b> nmap -sV -p 80,443 - 12 vulns
              </p>
              <p>
                <b>ATTACK</b> CVE-2021-41773 <em className="sev">CONFIRMED 3/3</em>
              </p>
              <p>
                finding <em className="sev">[CRITICAL]</em> path traversal &rarr; /etc/passwd
              </p>
              <p>
                report <em className="ok">&#10003; evidence + remediation exported</em>
              </p>
            </div>
          </div>
        </m.div>
      </div>
    </header>
  );
};

export default Hero;
