/**
 * Internship.jsx
 * --------------
 * Internship program section.
 * Highlights real-world exposure, learning outcomes, and available domains.
 */
import useSectionTitle from "../hooks/UseSectionTitle";

export default function Internship() {
    useSectionTitle("internship", "Internship Program");

  return (
    <section id="internship" className="section internship">
      <h2>Internship Program</h2>

      {/* Intro */}
      <p className="internship-intro">
        We offer internships on live and major client-based projects across
        multiple technology domains. Our programs are designed to bridge the gap
        between academics and industry by providing practical, real-world exposure.
      </p>

      {/* Key benefits */}
      <div className="internship-benefits">
        <ul>
          <li>Real-time project experience</li>
          <li>Industry-standard tools & technologies</li>
          <li>Professional mentoring by experienced engineers</li>
          <li>Internship certificate & performance evaluation</li>
        </ul>
      </div>

      {/* Domains */}
      <div className="internship-domains">
        <h3>Domains Available</h3>
        <div className="domains-grid">
          <span className="domain-pill">Web & Java Development</span>
          <span className="domain-pill">Cyber Security</span>
          <span className="domain-pill">Cloud Computing</span>
          <span className="domain-pill">Data Analysis</span>
        </div>
      </div>
    </section>
  );
}
