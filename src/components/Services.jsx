/**
 * Services.jsx
 * ------------
 * Services offered by AB Infotech Solutions.
 * Presented as clean, scannable service cards.
 */

import useSectionTitle from "../hooks/UseSectionTitle";

export default function Services() {
  // Update browser tab title when Services section is in view
  useSectionTitle("services", "Our Services");

  return (
    <section id="services" className="section services">
      <h2>Our Services</h2>

      <div className="services-grid">
        {/* Web & Java Development */}
        <div className="service-card">
          <h3>Web & Java Development</h3>
          <p>
            We design and develop responsive websites, enterprise applications,
            and Java-based solutions tailored to your business needs using modern
            frameworks and industry best practices.
          </p>
        </div>

        {/* Cyber Security */}
        <div className="service-card">
          <h3>Cyber Security</h3>
          <p>
            Protect your digital assets with our cyber security services including
            vulnerability assessments, penetration testing, security audits, and
            security awareness programs.
          </p>
        </div>

        {/* Cloud Computing */}
        <div className="service-card">
          <h3>Cloud Computing</h3>
          <p>
            We help organizations migrate, manage, and optimize cloud
            infrastructure using secure, scalable, and cost-effective cloud
            solutions.
          </p>
        </div>

        {/* Data Analysis */}
        <div className="service-card">
          <h3>Data Analysis</h3>
          <p>
            Transform raw data into actionable insights using advanced data
            analytics, visualization, and reporting techniques to support smarter
            business decisions.
          </p>
        </div>
      </div>
    </section>
  );
}
