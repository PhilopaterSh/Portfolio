import { m } from "framer-motion";
import { itemVariants } from "../animations/variants";
import SectionHeader from "./SectionHeader";
import { profileImg } from "../assets";
import { about } from "../data/portfolioData";

/**
 * Profile section: field of specialization, intro copy, and career objective
 * from `about`. Revision 2 (specs/001-hero-redesign) hosts the portrait that
 * moved out of the hero: FR-07 portrait + availability badge (DEC-05).
 */
const AboutSection = () => {
  return (
    <m.section
      id="about"
      className="content-section"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={itemVariants}
    >
      <SectionHeader num="01" title="Profile" />
      <div className="about-grid">
        <div className="about-text">
          <p className="about-lead">
            <strong>Field of Specialization:</strong> {about.field}
          </p>
          <p className="about-lead">{about.introduction}</p>
          <div className="career-objective">
            <h3 className="career-objective-title">Career Objective</h3>
            <p>{about.careerObjective}</p>
          </div>
        </div>
        {/* FR-07: portrait photo + availability badge relocated from the hero (DEC-05) */}
        <div className="about-photo-wrap">
          <img
            src={profileImg}
            alt="Philopater Shenouda (PhilopaterSh) - Junior Penetration Tester"
            className="about-photo"
            width="900"
            height="1260"
            loading="lazy"
            decoding="async"
          />
          <div className="status-badge">Available for Work</div>
        </div>
      </div>
    </m.section>
  );
};

export default AboutSection;
